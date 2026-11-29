---
title: "Atomic Spectra, Shielding, and the Shape of the Table"
level: 3
subject: chemistry
unit: "A"
order: 3
status: "available"
video: null
duration: null
cover: "Every element has a spectral fingerprint, and the reason two elements break the ionization energy trend is hiding in the same quantum numbers."
---
Put a piece of sodium salt in a flame and it goes yellow. Put indium in the
same flame and it goes blue.

And no other element gives you either of those colours. That is not a
coincidence of chemistry, it is the closest thing chemistry has to a
fingerprint, and it is how we know what stars are made of.

## Line spectra and what they prove

**The emission spectrum of a chemical element or chemical compound is the
spectrum of frequencies of electromagnetic radiation emitted due to
electrons making a transition from a high energy state to a lower energy
state. The photon energy of the emitted photons is equal to the energy
difference between the two states.**

**And the photon energy is fixed by the energy of the light itself:**


$$
E_{photon} = h\nu
$$


**And this is the key observation, and it is the experimental fact that
rules out the old atomic models entirely.** When an element is excited,
only certain frequencies come out. Not a continuous spread, as a hot
solid would give, but a set of sharp lines. And the production of line
spectra by the atoms of an element indicates that an atom can radiate
only a certain amount of energy, which leads to the conclusion that bound
electrons cannot have just any amount of energy but only a certain,
specific amount of energy.

**And that is why the Bohr model worked and the Rutherford model did not.**
Rutherford had the nuclear atom right, but he had no rule for which
energies the electrons were allowed, so he could not say what light to
expect. Bohr supplied the rule, and immediately predicted the hydrogen
spectrum.

**And each element's emission spectrum is unique.** The same arrangement
of electrons in a different nucleus gives different energy gaps, and
therefore different wavelengths. And that is why spectroscopy can be used
to identify elements in matter of unknown composition, and why the light
arriving from a distant star can be decoded into a list of the elements
in the cloud it crossed.

**And the practical version of this is the flame test**, and it is exactly
the same phenomenon as a neon sign, just differently arranged. When
platinum wire dipped in a sodium nitrate solution is inserted into a flame,
the sodium atoms emit an amber yellow color. When indium is inserted, the
flame becomes blue.

## Worked calculation: the Rydberg formula

**And in 1888 a Swedish physicist named Johannes Rydberg found the
empirical formula that lets you predict those wavelengths from quantum
numbers alone,** and it works for hydrogen and hydrogen-like ions:


$$
\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$


where $R_H$ is the Rydberg constant for hydrogen, approximately
1.09677583 × 10⁷ m⁻¹, and $n_2 > n_1$ are the principal quantum numbers
for the two energy levels involved.

**And the worked example is the strongest line in the visible hydrogen
spectrum, the red one called Balmer alpha, which is the transition from
$n_2 = 3$ down to $n_1 = 2$.**


$$
\frac{1}{\lambda} = 1.09677583 \times 10^7\left(\frac{1}{4} - \frac{1}{9}\right) = 1.09677583 \times 10^7 \times \frac{5}{36}
$$



$$
= 1.5233 \times 10^6\ \text{m}^{-1}
$$


**And so:**


$$
\lambda = \frac{1}{1.5233 \times 10^6} = 6.565 \times 10^{-7}\ \text{m} = 656.5\ \text{nm}
$$


**And that is the red line at 656.5 nm, and if you had never computed it
you could have looked it up and found the same number.**

**And the series are named after the man who first saw them.** Setting
$n_1 = 1$ gives the Lyman series in the extreme ultraviolet, and setting
$n_1 = 2$ gives the Balmer series in the visible.

**And there is a nice limit inside the formula.** Let $n_2$ go to
infinity, which means taking the electron infinitely far away, and for the
Balmer series you get the shortest possible wavelength of that series:


$$
\lambda_{limit} = \frac{1}{R_H / 4} = 364.7\ \text{nm}
$$


**And that limit is exactly the ionization energy of hydrogen seen from
the other side**, because at the series limit the electron has been
completely removed, and the energy needed to get there is 13.6 eV, the
same 1312 kJ/mol you calculated from the Bohr energy levels.

**And for a hydrogen-like ion the formula picks up the nuclear charge
squared:**


$$
\frac{1}{\lambda} = RZ^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$


## Shielding: why the outer electron is not feeling the whole nucleus

**And the spectra say that the energies of the levels are quantized, but
they do not by themselves tell you how the levels are arranged in
multi-electron atoms.** For that you need a different idea.

**And that idea is the effective nuclear charge.** In atomic physics, the
effective nuclear charge of an electron in a multi-electron atom or ion
is the number of elementary charges an electron experiences by the
nucleus. It is denoted by $Z_{eff}$ or $Z^*$.

**And the equation behind it is very simple:**


$$
Z_{eff} = Z - S
$$


where $Z$ is the number of protons in the nucleus, the atomic number,
and $S$ is the shielding constant.

**And $S$ is the accumulated screening of all the electrons between the
one you are asking about and the nucleus.** And that is not a fudge: the
inner electrons do not vanish, they push back, and the outer electron
feels a smaller charge than the atom's atomic number suggests.

**And you can see the effect plainly in iron.** The nucleus of iron
contains 26 protons. The 1s electron of iron, the closest one to the
nucleus, sees an effective atomic number of 25. And the 4s electrons in
iron, which are furthest from the nucleus, feel an effective atomic
number of only 5.43 because of the 25 electrons in between screening the
charge.

**And in the periodic table, effective nuclear charge decreases down a
group and increases left to right across a period.** That single sentence
explains the direction of almost every trend in the table.

**And there is a rule set for working out $S$ without a computer: the
simplest method for determining the shielding constant for a given
electron is the use of Slater's rules, devised by John C. Slater, and
published in 1930.** And more theoretically justified values come from
the Hartree–Fock method, and Clementi and co-workers published refined
effective nuclear charge values in 1963 and 1967.

## Worked calculation: reading the exceptions off the numbers

**And now the payoff, because this is where the shielding and penetration
ideas explain the exceptions to the ionization energy trend, and they
explain them exactly.**

**And the first exception is beryllium at 900 kJ/mol, dropping to boron
at 8.3 eV.** Boron has its last electron in a 2p orbital, which has its
electron density farther away from the nucleus on average than the 2s
electrons in the same shell, and the 2s electrons then shield the 2p
electron from the nucleus to some extent. So it is easier to remove the
2p electron from boron than to remove a 2s electron from beryllium.

**And the second exception is nitrogen at 14.5 eV, dropping to oxygen at
13.6 eV.** Oxygen's last electron shares a doubly occupied p orbital with
an electron of opposing spin, and two electrons in the same orbital are
closer together on average than two electrons in different orbitals, so
they shield each other from the nucleus more effectively and it is
easier to remove one.

**And you can see both of these directly in the effective nuclear charge
values, and that is the whole point.** Here is a table of $Z_{eff}$ from
the Clementi and co-worker calculations, and the 2s and 2p values for the
second period are the interesting ones:

| Element | $Z_{eff}$ 1s | $Z_{eff}$ 2s | $Z_{eff}$ 2p |
|---|---|---|---|
| Lithium | 2.691 | 1.279 | — |
| Beryllium | 3.685 | 1.912 | — |
| Boron | 4.680 | 2.576 | 2.421 |
| Carbon | 5.673 | 3.217 | 3.136 |
| Nitrogen | 6.665 | 3.847 | 3.834 |
| Oxygen | 7.658 | 4.492 | 4.453 |
| Fluorine | 8.650 | 5.128 | 5.100 |
| Neon | 9.642 | 5.758 | 5.758 |

**And now read down the 2s and 2p columns.** Every single element from
boron onwards has a 2p electron that feels a *smaller* effective nuclear
charge than its own 2s electrons. Boron's 2p electron feels 2.421 while
its 2s electrons feel 2.576, and oxygen's 2p electron feels 4.453 while
its 2s electrons feel 4.492.

**And that is penetration, and it is the whole explanation.** An s
orbital points straight at the nucleus, so its electrons spend real time
inside the inner shells and experience less screening. A p orbital has a
node at the nucleus and never goes there, so it feels more shielding and
less effective nuclear charge. And that is exactly why boron is easier
to ionize than beryllium, and why oxygen is easier to ionize than
nitrogen.

**And the same reasoning explains the drops within the third period.** The
magnesium to aluminium drop is the 3p electron of aluminium appearing
against the 3s electrons of magnesium, and the zinc 9.4 eV to gallium
6.0 eV drop is the same story in the d-block.

## Your turn

**A: why does each element have a unique emission spectrum?** Because each
element has its own set of electron energy gaps, and the photon energy
equals that gap, so each element emits its own set of wavelengths.

**A: using the Rydberg formula, what is the wavelength of the Lyman alpha
line, the transition from n = 2 to n = 1?** 1/λ = 1.09677583 × 10⁷ × (1 −
1/4) = 8.2258 × 10⁶ m⁻¹, so λ = 121.6 nm, in the extreme ultraviolet.

**A: what is the effective nuclear charge on a 2p electron of neon, and
how much shielding does it experience?** The table gives 5.758, and since
neon has Z = 10 the shielding constant is 10 − 5.758 = 4.242.

**A: why is the second ionization energy of aluminium, 1816 kJ/mol, so
much larger than the first, 577 kJ/mol?** Aluminium is [Ne]3s²3p¹, so the
second electron to go has to come out of the filled 3s subshell much
closer to the nucleus, with no inner p electron screening it.

**A: why do lithium and sodium have such low ionization energies for
their position in the table?** Their outermost s electron feels an
effective nuclear charge of only 1.279 in lithium and 2.507 in sodium,
because a full inner shell is screening almost the entire nuclear charge.

## What to take away

Atomic spectra are line spectra, and the fact that they are lines proves
that electron energies are quantized, with each element having its own
set of gaps. The Rydberg formula predicts those wavelengths from quantum
numbers alone, and its series limit is the ionization energy seen from
the other side. Effective nuclear charge, the nuclear charge minus the
screening from inner electrons, is what actually governs the trends, and
the fact that s electrons penetrate closer to the nucleus than p electrons
is the reason beryllium and nitrogen sit above their neighbors.
