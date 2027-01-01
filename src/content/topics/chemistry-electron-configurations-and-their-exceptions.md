---
title: "Electron Configurations and Their Exceptions"
level: 4
subject: chemistry
unit: "A"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One filling order gives you the configuration of almost every element, its group and its ions. Chromium and copper break the rule, and they have a good reason."
---
In 1922, element 72 was still missing. Most chemists looked for it among the rare earths, because it came right after them. Niels Bohr wrote down its electron configuration and said no: this one has to behave like zirconium. Two colleagues in Copenhagen took some ordinary zirconium ore and put it under X-rays. There it was. It had been in every collection of minerals for more than a hundred years. They phoned Bohr the news just before he had to give his Nobel lecture, and he announced it that same day. They called it hafnium, after the Latin name of the city.

## The order

Electrons fill the orbitals from the lowest energy up. The order is the one of $n + l$, and if there's a tie, the smaller $n$ comes first:

$$
1s\;\;2s\;\;2p\;\;3s\;\;3p\;\;4s\;\;3d\;\;4p\;\;5s\;\;4d\;\;5p\;\;6s\;\;4f\;\;5d\;\;6p\;\;7s
$$

An $s$ holds 2 electrons, a $p$ 6, a $d$ 10 and an $f$ 14. Three rules apply:

- **Lowest first.** Fill a lower one before you go on.
- **Pauli.** Two electrons at most in each orbital, with opposite spins.
- **Hund.** In orbitals of the same energy, one electron goes into each before any of them pair up, and all with the same spin.

**Example 1.** Iron, $Z = 26$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$. Short: $[\mathrm{Ar}]\,4s^2\,3d^6$. In the five $3d$ orbitals there are six electrons, so one pair and **four** alone.

![The orbitals of iron drawn as boxes with arrows. The 4s has a pair, and the five 3d boxes have one pair and four single arrows.](/figures/iron-boxes.svg)

**Example 2.** $[\mathrm{Ar}]\,4s^2\,3d^{10}\,4p^3$. The largest $n$ is 4, so it's in period 4. $10 + 2 + 3 = 15$, group 15. It's arsenic.

And hafnium? Before it, the $4f$ fills with 14 electrons. That makes it $[\mathrm{Xe}]\,6s^2\,4f^{14}\,5d^2$. Its outer electrons are $s^2d^2$, just like those of zirconium, $[\mathrm{Kr}]\,5s^2\,4d^2$. So it belongs to group 4. That's all Bohr needed.

## The two that break the rule

| | By the rule | In reality |
|---|---|---|
| Cr, $Z = 24$ | $4s^2\,3d^4$ | $4s^1\,3d^5$ |
| Cu, $Z = 29$ | $4s^2\,3d^9$ | $4s^1\,3d^{10}$ |

Why? The $4s$ and the $3d$ are almost equal in energy here. Then small things decide. With $4s^1\,3d^5$, chromium has six electrons, each in its own orbital and all with parallel spins. They keep out of each other's way, and that's worth more than the small step up. In copper, a complete $3d$ lies lower than the $4s$.

You'll often hear that "half-full and full shells are especially stable". It's a good way to remember these two, but don't believe it too much. Below them in the table, silver and gold do the same as copper, and molybdenum does the same as chromium. Tungsten doesn't. And palladium has no electron in $5s$ at all. Nature adds up all the energies every time.

## Ions: the last in aren't the first out

To make a positive ion, take electrons away from the **largest $n$**, and not from the orbital that was filled last.

**Example 3.** $\mathrm{Fe^{2+}}$: take away the two $4s$ electrons. $[\mathrm{Ar}]\,3d^6$. And $\mathrm{Fe^{3+}}$: one more, from the $3d$. $[\mathrm{Ar}]\,3d^5$.

That's the most common mistake in this topic. Once the $3d$ has electrons in it, it lies lower than the $4s$ and closer to the nucleus. So the $4s$ electrons are on the outside, and they go first. Almost all the metals of this row have a +2 ion because of that.

![An iron atom with its 4s electrons on the outside. An arrow takes these two away first, and the 3d electrons underneath stay.](/figures/ion-removal.svg)

For negative ions, add electrons where the next ones would go. $\mathrm{S^{2-}}$: $1s^2\,2s^2\,2p^6\,3s^2\,3p^6$, the same as argon.

## Magnets

An atom or ion with unpaired electrons is pulled into a magnetic field. It's **paramagnetic**. If all of them are paired, it's pushed out very weakly: **diamagnetic**.

**Example 4.** $\mathrm{Mn^{2+}}$ is $3d^5$ with five unpaired electrons, the most you can have with $d$ orbitals. $\mathrm{Zn^{2+}}$ is $3d^{10}$ with none. It's also the reason why zinc salts are white. To have a color, an ion of this kind usually needs a $d$ shell that's partly full.

## Your turn

**In what order do the 4s and the 3d fill, and in what order do they empty?** The 4s fills first, and it also loses its electrons first.

**What's the configuration of chromium?** $[\mathrm{Ar}]\,4s^1\,3d^5$, with six unpaired electrons.

**How do you find the group of an element with electrons in its $p$ orbitals?** Ten, plus the electrons in the outer $s$ and $p$.

**What does Hund's rule say?** In orbitals with the same energy, the electrons first go in one by one with the same spin.

**Is $\mathrm{Zn^{2+}}$ paramagnetic?** No. Its $3d$ is full, so all its electrons are paired.

## What to take away

Electrons fill orbitals by $n + l$, two in each at most, and one by one if the energies are equal. The largest $n$ gives the period, and the outer electrons give the group. Chromium and copper take one electron from the 4s because the energies are nearly the same. Positive ions lose the electrons with the largest $n$ first.
