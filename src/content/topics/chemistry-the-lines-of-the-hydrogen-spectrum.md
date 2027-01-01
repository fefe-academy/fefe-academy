---
title: "The Lines of the Hydrogen Spectrum"
level: 5
subject: chemistry
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A tube of hydrogen glows pink, and a prism turns it into four sharp lines. With one formula you can predict all of them, and those that no eye can see."
---
In 1885 Johann Balmer, a teacher at a girls' school in Basel who was nearly sixty and had never published anything in physics, was given four numbers: 656.3, 486.1, 434.0 and 410.2. They were the wavelengths, in nanometers, of the light of hydrogen. He played with them until he found a formula that gave all four. He had no idea why it worked. It took twenty-eight years and a young Dane to explain it.

## Which formula do you need?

An electron in hydrogen can only have certain energies:

$$
E_n = -\frac{13.6 \text{ eV}}{n^2} = -\frac{2.18 \times 10^{-18} \text{ J}}{n^2}
$$

It is negative because the electron is bound. At $n = \infty$ it is free, with zero energy.

When it falls from one level to a lower one, it gives off a **photon** with exactly the difference:

$$
hf = \frac{hc}{\lambda} = E_{\text{high}} - E_{\text{low}}
$$

Putting both together, you get the **Rydberg equation**:

$$
\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad n_2 > n_1
$$

**A shortcut.** $\lambda\,(\text{nm}) = \frac{1{,}240}{\Delta E\,(\text{eV})}$. With electronvolts and nanometers you can do almost everything without powers of ten.

## Which series are there?

They are named after the level where the electron **lands**.

| Series | $n_1$ | Region | First line | Limit |
| --- | --- | --- | --- | --- |
| Lyman | 1 | ultraviolet | 121.6 nm | 91.2 nm |
| Balmer | 2 | visible (and near UV) | 656.3 nm | 364.6 nm |
| Paschen | 3 | infrared | 1,875 nm | 820 nm |
| Brackett | 4 | infrared | 4,051 nm | 1,458 nm |

![Energy levels of hydrogen as horizontal lines that crowd together toward zero. Groups of arrows fall to levels 1, 2 and 3 and are labeled Lyman, Balmer and Paschen, with their wavelengths.](/figures/hydrogen-levels.svg)

The **first line** comes from the level just above: the least energy and the longest wavelength. The **limit** comes from $n_2 = \infty$.

## Worked problems

**Problem 1.** Find the wavelength of the line from $n = 4$ to $n = 2$. What color is it?

$\Delta E = 13.6\left(\frac{1}{4} - \frac{1}{16}\right) = 2.55$ eV. $\lambda = \frac{1{,}240}{2.55} = 486$ nm, blue-green.

**Problem 2. Which jump is it?** Hydrogen gives off light of 102.6 nm. It is ultraviolet, so it must be Lyman, $n_1 = 1$. $\Delta E = \frac{1{,}240}{102.6} = 12.09$ eV. $\frac{13.6}{n^2} = 13.6 - 12.09 = 1.51$: $n^2 = 9$, $n = 3$.

How do you guess the series? If the photon has more than 10.2 eV, it is Lyman. From 1.89 to 3.40 eV, Balmer. Below 1.51, Paschen or beyond.

**Problem 3. Does it absorb?** An atom at $n = 1$ meets a photon of 11.0 eV. It would need 10.2 to go to $n = 2$ or 12.09 to go to 3. Neither fits, so the photon **goes by**. There is no change to give. A photon of 15.0 eV, on the other hand, is enough to pull the electron off, and what is left over, 1.4 eV, is **kinetic energy**.

**Problem 4. Ionization energy.** Per mole: $2.18 \times 10^{-18} \times 6.022 \times 10^{23} = 1{,}313$ kJ/mol. Look it up in any table: 1,312. The lines of a pink glow give you the number.

**Problem 5. How many lines?** Many atoms are excited to $n = 4$. How many different lines can they give? 4→3, 4→2, 4→1, 3→2, 3→1, 2→1: six.

$$
N = \frac{n(n - 1)}{2}
$$

**Problem 6. An ion.** $\mathrm{He^{+}}$ has one electron and $Z = 2$: $E_n = -\frac{54.4}{n^2}$ eV. The line from 4 to 2: $54.4 \times 0.1875 = 10.2$ eV, 121.6 nm. The same as from 2 to 1 in hydrogen. In 1897 an astronomer found lines "of hydrogen" in a star that had no business being there. They were of helium.

### Where does Bohr's model fail?

It gives hydrogen to four digits, and helium, with just two electrons, not at all. Nor does it explain why some lines are brighter, or why they split in a magnetic field. The electron isn't a little ball in orbit. But its **energies**, the only thing we have used here, quantum mechanics gives just the same.

And a spectrum is a **fingerprint**. In 1868, a yellow line in the light of the Sun belonged to no known element. They called it *helium*, from the Greek for Sun. It took 27 years to find it on Earth.

## Your turn

**Why does hydrogen give off only certain wavelengths?** Its electron can only have certain energies, so the photons can only carry the differences between them.

**What do the lines of the Balmer series have in common?** In all of them the electron lands on level 2, and four of them can be seen.

**What is the limit of a series?** The line of a fall from infinity, with the most energy and the shortest wavelength of the series.

**What happens if a photon doesn't have exactly the energy of a jump?** The atom doesn't absorb it, unless there is enough to pull the electron off completely.

**Why is the energy of the electron negative?** Zero is given to the free electron, and a bound one has less energy than that.

## What to take away

In hydrogen, $E_n = -\frac{13.6}{n^2}$ eV, and each line is the difference between two levels: $\lambda = \frac{1{,}240}{\Delta E}$ with nm and eV. Landing on 1 gives ultraviolet, on 2 visible light, on 3 infrared. The first line of a series has the longest wavelength and the limit the shortest. A photon is only absorbed if it fits a jump or ionizes the atom. The spectrum is the fingerprint of each element.
