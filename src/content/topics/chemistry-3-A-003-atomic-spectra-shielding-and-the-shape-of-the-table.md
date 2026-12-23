---
title: "Atomic Spectra, Shielding, and the Shape of the Table"
level: 3
subject: chemistry
unit: "A"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Every element has a spectral fingerprint, and the reason two elements break the ionization energy trend is hiding in the same quantum numbers."
---
Why do elements give different flame colors? Hold a sodium salt in a
flame and it glows yellow. Indium in the same flame glows blue. Each
element gives out its own set of colors, so the light tells you which
element you have.

That set of colors is the closest thing chemistry has to a fingerprint,
and it is how we know what stars are made of.

## What do line spectra prove?

**The emission spectrum of a chemical element or chemical compound is the specific and unique set of frequencies of electromagnetic radiation that are emitted when the atoms of the element or compound are excited.**

**The energy of a photon depends only on the frequency of the light:**

$$
E_{\text{photon}} = h\nu
$$

**This is the key observation, and it is the experimental fact that rules out the old atomic models entirely.** When an element is excited, only certain frequencies come out. A hot solid gives off a continuous spread of colors, but the separate atoms in a gas give a set of sharp lines. That forces the conclusion that bound electrons have only certain, specific amounts of energy.

**That is why the Bohr model worked and the Rutherford model did not.** Rutherford had the nuclear atom right, but he had no rule for which energies the electrons were allowed. Bohr supplied the rule, and immediately predicted the hydrogen spectrum.

**Each element's emission spectrum is unique.** The same arrangement of electrons in a different nucleus gives different energy gaps, and therefore different wavelengths. That is why spectroscopy can identify elements in matter of unknown composition.

**The practical version of this is the flame test**, and it is exactly the same phenomenon as a neon sign, just differently arranged. When platinum wire dipped in a sodium nitrate solution is inserted into a flame, the sodium atoms emit an amber yellow color. When indium is inserted, the flame becomes blue.

## How do you calculate with the Rydberg formula?

**In 1888 a Swedish physicist named Johannes Rydberg found the empirical formula that fits the wavelengths of the hydrogen lines,** and it is remarkable how many separate lines one simple expression gets right.

$$
\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

where $R_H$ is the Rydberg constant for hydrogen, approximately 1.09677583 × 10⁷ m⁻¹, and $n_1$ and $n_2$ are the principal quantum numbers of the lower and upper levels.

**The worked example is the strongest line in the visible hydrogen spectrum,** the red line at 656.5 nm, which is the Balmer line with $n_1 = 2$ and $n_2 = 3$.

$$
\frac{1}{\lambda} = 1.09677583 \times 10^7\left(\frac{1}{4} - \frac{1}{9}\right) = 1.09677583 \times 10^7 \times \frac{5}{36}
$$

$$
= 1.5233 \times 10^6\ \text{m}^{-1}
$$

$$
\lambda = \frac{1}{1.5233 \times 10^6} = 6.565 \times 10^{-7}\ \text{m} = 656.5\ \text{nm}
$$

**That is the red line you see in any hydrogen discharge tube.**

**The series are named after the people who found or described them.**
Setting $n_1$ to 1, 2, 3, 4 gives the Lyman, Balmer, Paschen and
Brackett series, and within each series the lines crowd together toward
shorter wavelengths as $n_2$ rises.

**There is a nice limit inside the formula.** Let $n_2$ go to infinity, which means taking the electron infinitely far away, and for the Balmer series you get the shortest possible wavelength of that series:

$$
\lambda_{\text{limit}} = \frac{1}{R_H / 4} = 364.7\ \text{nm}
$$

**A series limit is an ionization energy seen from the other side**,
because at the limit the electron has been completely removed. The
Balmer limit of 364.7 nm corresponds to 3.4 eV, the energy that frees an
electron already in the second level. Put $n_1 = 1$ instead and you get
the Lyman limit, 91.2 nm, which corresponds to 13.6 eV. That is the
ionization energy of hydrogen from its ground state, the same 1312
kJ/mol the Bohr energy levels give.

**For a hydrogen-like ion the formula picks up the nuclear charge
squared:**

$$
\frac{1}{\lambda} = RZ^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)
$$

## Why does the outer electron feel less nuclear charge?

**The spectra say that the energies of the levels are quantized, but they do not by themselves tell you how the levels are arranged in multi-electron atoms.**

**For that you need the idea of the effective nuclear charge.** In atomic physics, the
effective nuclear charge of an electron in a multi-electron atom or ion
is the number of elementary charges it feels from the nucleus. It is
denoted by $Z_{\text{eff}}$ or $Z^*$.

**The equation behind it is very simple:**

$$
Z_{\text{eff}} = Z - S
$$

where $Z$ is the number of protons in the nucleus, the atomic number,
and $S$ is the shielding constant.

**$S$ adds up the screening by all the other electrons in the atom.**
The electrons in inner shells screen the nucleus almost completely, and
the electrons in the same shell screen it only a little, so the outer
electron feels a smaller charge than the atomic number suggests.

**You can see the effect plainly in iron.** The nucleus of iron contains 26 protons. The 1s electron, the closest one to the nucleus, sees an effective atomic number of 25. The 4s electrons, furthest from the nucleus, feel an effective atomic number of only 5.43.

**In the periodic table, the effective nuclear charge on the outer
electrons rises steadily from left to right across a period.** It also
rises down a group, from 1.28 in lithium to 2.51 in sodium, for example,
but the outer electron is held more weakly even so, because it sits in a
larger shell, further from the nucleus. Those two facts together explain
the direction of almost every trend in the table.

**There is a rule set for working out $S$ without a computer: the simplest method for determining the shielding constant for a given electron is the use of Slater's rules, devised by John C. Slater, and published in 1930.**

## How do you read the exceptions off the numbers?

**The first exception is beryllium at 9.3 eV, dropping to boron at 8.3
eV.** Boron has its last electron in a 2p orbital, which has its
electron density farther from the nucleus on average than the 2s
electrons in the same shell, so it comes away more easily.

**The second exception is nitrogen at 14.5 eV, dropping to oxygen at
13.6 eV.** Nitrogen has one electron in each of its three 2p orbitals.
Oxygen has to pair two electrons in one of them, and two electrons
sharing an orbital repel each other strongly, so one of the pair comes
away more easily.

**You can see the first of these in the effective nuclear charge
values,** because boron's 2p electron feels a smaller charge than its 2s
electrons do.

| Element | $Z_{\text{eff}}$ 1s | $Z_{\text{eff}}$ 2s | $Z_{\text{eff}}$ 2p |
|---|---|---|---|
| Lithium | 2.691 | 1.279 | — |
| Beryllium | 3.685 | 1.912 | — |
| Boron | 4.680 | 2.576 | 2.421 |
| Carbon | 5.673 | 3.217 | 3.136 |
| Nitrogen | 6.665 | 3.847 | 3.834 |
| Oxygen | 7.658 | 4.492 | 4.453 |
| Fluorine | 8.650 | 5.128 | 5.100 |
| Neon | 9.642 | 5.758 | 5.758 |

**Now compare the 2s and 2p columns.** From boron to fluorine the 2s
value is larger than the 2p value, and by neon the two have become
equal. In boron, where the gap is widest, the 2p electron is the easier
one to pull out.

**That is called penetration.** An s electron can be found right at the
nucleus, so it spends real time inside the inner shells and experiences
less shielding. A p orbital has a node at the nucleus, so a p electron
spends less time close in and feels more shielding.

**The same reasoning explains the drops within the third period.**
Aluminum falls below magnesium because its outermost electron is a 3p
electron, while magnesium's are 3s. Sulfur falls below phosphorus
because it has to pair two electrons in one 3p orbital.

## Your turn

**Why does each element have a unique emission spectrum?** Because each
element has its own set of electron energy gaps, and the photon energy
equals that gap, so each element emits its own set of wavelengths.

**Using the Rydberg formula, what is the wavelength of the Lyman alpha
line, the transition from n = 2 to n = 1?** 1/λ = 1.09677583 × 10⁷ × (1
− 1/4) = 8.2258 × 10⁶ m⁻¹, so λ = 121.6 nm, far into the ultraviolet.

**What is the effective nuclear charge on a 2p electron of neon, and
how much shielding does it experience?** The table gives 5.758, and since
neon has Z = 10 the shielding constant is 10 − 5.758 = 4.242.

**Why is the second ionization energy of aluminum, 1817 kJ/mol, so much
larger than the first, 577 kJ/mol?** Aluminum is [Ne]3s²3p¹, so the
second electron has to leave an ion that is already positive, and it
comes out of the filled 3s subshell, which penetrates closer to the
nucleus than 3p.

**Why do lithium and sodium have the lowest ionization energies in their
periods?** Their outermost s electron feels an effective nuclear charge
of only 1.279 in lithium and 2.507 in sodium, because a full inner shell
is screening almost the entire nuclear charge.

## What to take away

Atomic spectra are line spectra, and the fact that they are lines proves
that electron energies are quantized, with each element having its own
set of gaps. The Rydberg formula predicts those wavelengths from quantum
numbers alone, and the limit of the Lyman series is hydrogen's
ionization energy seen from the other side. Effective nuclear charge and
the size of the outer shell govern the trends. Beryllium sits above
boron because s electrons penetrate closer to the nucleus than p
electrons, and nitrogen sits above oxygen because oxygen has to pair two
electrons in one orbital.
