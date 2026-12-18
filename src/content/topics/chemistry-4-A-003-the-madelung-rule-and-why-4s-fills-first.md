---
title: "The Madelung Rule and Why 4s Fills Before 3d"
level: 4
subject: chemistry
unit: "A"
order: 3
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "The filling order of the periodic table has one exception, and the exception is the most interesting part."
---
Why does the 4s subshell fill before the 3d? Every chemistry student learns the order in which subshells fill; most never learn why it is the order it is, and that is a shame, because the order is strange enough to need explaining. The answer is the Madelung rule and the close energies of 4s and 3d.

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
filled before the 3d subshell, even though 3d comes before 4s in the
alphabetical naming. The 4f subshell is filled before the 5d. The
rule fills subshells in order of $n + \ell$, not shells in order.

## Why does 4s fill before 3d?

**Here is the honest answer, and it is not the one usually given.**
The 4s and 3d subshells are close in energy, and the ordering is a
convenience that works for most atoms rather than a law of nature.

**There is a second effect that makes the 4s-first order more than a
mnemonic: an s orbital is closer to the nucleus than a d orbital of the
same shell.** Orbitals of type s have a higher probability density close
to the nucleus, which means greater penetration, which means their
electrons experience less shielding and are held more tightly. A
tightly held 4s electron is genuinely lower in energy than a 3d electron
in a neutral atom.

**This penetration effect also explains something you will meet
constantly: transition metals lose their 4s electrons before their 3d
electrons when they form ions.** Iron is written [Ar] 4s² 3d⁶ as a
neutral atom and Fe²⁺ is [Ar] 3d⁶. When the atom is ionized the
ordering changes, which is why the Madelung rule applies only to neutral
atoms in their ground state.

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

**All these exceptions are not very relevant for chemistry, as the
energy differences are quite small and the presence of a nearby atom can
change the preferred configuration.** They occur as the result of
interelectronic repulsion effects.

## What are shielding and effective nuclear charge?

**This is the part that connects the filling order to the properties
of the elements, and it is the part that explains the trends in the
periodic table.**

**In atomic physics, the effective nuclear charge of an electron in a
multi-electron atom or ion is the number of elementary charges an
electron experiences by the nucleus.** It is denoted $Z_{eff}$ or $Z^*$.
The term "effective" is used because the shielding effect of
negatively charged electrons prevents higher energy electrons from
experiencing the full nuclear charge of the nucleus due to the repelling
effect of inner layers.

**The relationship is simple:**


$$
Z_{eff} = Z - S
$$


**$Z$ is the number of protons in the nucleus and $S$ is the
shielding constant, which can be determined using quantum chemistry
methods or estimated empirically via Slater's rules**, devised by John C.
Slater and published in 1930.

**That is the whole of the periodic trends in one sentence.** In the
periodic table, effective nuclear charge decreases down a group and
increases left to right across a period. Ionization energy generally
increases from left to right within a given period, and generally
decreases from top to bottom in a given group, because the outermost
electron is held more tightly when $Z_{eff}$ is larger.

## What does the worked calculation show?

**Here is the arithmetic of the trend, using a simple approximation
of shielding.** Take the two electrons in the 1s shell of lithium, atomic
number 3. Each one shields the other almost completely, so for the outer
2s electron:


$$
Z_{eff} = Z - S = 3 - 2 = 1
$$


**Now go to sodium, atomic number 11, configuration 1s² 2s² 2p⁶ 3s¹.**
The single 3s electron sees the nucleus through ten core electrons:


$$
Z_{eff} = 11 - 10 = 1
$$


**Sodium's outer electron feels the same effective charge as
lithium's, and yet sodium's ionization energy is 496 kJ/mol while
lithium's is 520 kJ/mol.** The difference is the radius. The extra shell
means the valence electron is further out, and further out means weaker
attraction even at the same effective charge. **That is the two-part
explanation of the group trend: effective nuclear charge stays roughly
constant down a group, and the radius grows.**

**Across a period, take chlorine, atomic number 17.** For a simple
count, the valence 3p electron is screened by the ten core electrons:


$$
Z_{eff} = 17 - 10 = 7
$$


**Chlorine's first ionization energy is 1251 kJ/mol, against sodium's
496 kJ/mol at the same period.** Across the period the nuclear charge
rises by 7 and the shielding barely changes, so the effective charge
nearly doubles and the valence electron is held much more tightly. 
that is the period trend in one line.

## Your turn

**What does the Madelung rule say?** Electrons fill subshells in
order of $n + \ell$, and where two subshells have the same $n + \ell$, the
one with the lower $n$ fills first.

**What is the electron configuration of copper, and why is it an
exception?** [Ar] 3d¹⁰ 4s¹, where the Madelung rule predicts [Ar] 3d⁹
4s². A filled d subshell is more stable than a filled s subshell, so the
atom borrows an electron.

**Why does 4s fill before 3d?** Because the 4s electrons penetrate
closer to the nucleus and are held more tightly, so 4s really is lower in
energy than 3d in a neutral atom. It stops being true once the atom
is ionized.

**How is effective nuclear charge defined?** $Z_{eff} = Z - S$: the
atomic number minus the shielding constant. It is the charge an electron
actually feels.

**Why does ionization energy decrease down a group?** The effective
nuclear charge stays roughly constant down a group, but each row adds a
shell, so the valence electron is further from the nucleus and less
tightly held.

## What to take away

The Madelung rule orders subshells by $n + \ell$, and it works because s
orbitals penetrate close to the nucleus and are held more tightly than the
d and f subshells they precede. It is a rule of thumb with twenty known
exceptions, all of them small rearrangements in the d-block and f-block.
What really ties the periodic table together is $Z_{eff} = Z - S$: across
a period the nuclear charge rises while the shielding barely moves, and
down a group a new shell is added while the effective charge stays
roughly the same.
