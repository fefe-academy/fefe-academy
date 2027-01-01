---
title: "Quantum Numbers: Allowed or Not"
level: 5
subject: chemistry
unit: "A"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Four numbers are the address of an electron. Learn which addresses exist, count how many electrons fit in each building, and find the ones that are made up."
---
A letter needs a country, a city, a street and a number. An electron needs four numbers too. And just as there is no 8,000 on a street with twenty houses, there are combinations that don't exist. They come out of an equation that Schrödinger wrote in a hotel in the Alps at Christmas in 1925. The equation is hard. The rules that come out of it you can learn in ten minutes.

## What are the four numbers?

| Number | Name | Values | What it tells you |
| --- | --- | --- | --- |
| $n$ | principal | 1, 2, 3… | size and energy of the shell |
| $\ell$ | orbital | 0 to $n - 1$ | shape: $s$, $p$, $d$, $f$ |
| $m_\ell$ | magnetic | $-\ell$ to $+\ell$ | direction in space |
| $m_s$ | spin | $+\frac{1}{2}$ or $-\frac{1}{2}$ | which way the electron "spins" |

The first three describe the **orbital**, and the fourth the **electron** in it.

**Read it as a chain.** $n$ limits $\ell$, and $\ell$ limits $m_\ell$. Check always in that order.

**Example 1. Allowed or not?**

| $(n, \ell, m_\ell, m_s)$ | Verdict |
| --- | --- |
| $(3, 2, -1, +\frac{1}{2})$ | allowed: a $3d$ |
| $(2, 2, 0, -\frac{1}{2})$ | no: $\ell$ can be at most 1 |
| $(4, 1, 2, +\frac{1}{2})$ | no: with $\ell = 1$, $m_\ell$ is −1, 0 or 1 |
| $(1, 0, 0, 1)$ | no: the spin is $\pm\frac{1}{2}$ |
| $(5, 0, 0, -\frac{1}{2})$ | allowed: a $5s$ |
| $(0, 0, 0, +\frac{1}{2})$ | no: $n$ begins at 1 |

## How many electrons fit?

**Pauli's exclusion principle:** no two electrons in an atom have the same **four** numbers. So each orbital holds **two**, with opposite spins.

A subshell has $2\ell + 1$ orbitals. A shell has $n^2$, with $2n^2$ electrons.

| Shell | Subshells | Orbitals | Electrons |
| --- | --- | --- | --- |
| 1 | $1s$ | 1 | 2 |
| 2 | $2s$ $2p$ | 4 | 8 |
| 3 | $3s$ $3p$ $3d$ | 9 | 18 |
| 4 | $4s$ $4p$ $4d$ $4f$ | 16 | 32 |

**Example 2. How many electrons can have…** (a) $n = 4$, $\ell = 2$? A $4d$: 10. (b) $n = 3$, $m_\ell = 0$? One orbital in $3s$, one in $3p$, one in $3d$: 6. (c) $n = 3$, $\ell = 1$, $m_\ell = -1$? One orbital: 2. (d) $n = 2$, $m_s = +\frac{1}{2}$? Half of 8: 4.

![The s orbital as a ball, the three p orbitals as double lobes along the x, y and z axes, and the five d orbitals.](/figures/orbital-shapes.svg)

## In what order are they filled?

By energy, and in an atom with several electrons that depends on $n + \ell$. The **smaller the sum, the lower**. If there is a tie, the smaller $n$ wins.

$4s$: $4 + 0 = 4$. $3d$: $3 + 2 = 5$. So $4s$ comes first. $4p$: 5, tied with $3d$, and $3d$ wins.

$$
1s\;2s\;2p\;3s\;3p\;4s\;3d\;4p\;5s\;4d\;5p\;6s\;4f\;5d\;6p\;7s\;5f\;6d\;7p
$$

**Hund's rule:** within a subshell, electrons first go one in each orbital, with the **same spin**, and only then do they pair up.

**Example 3.** Order these electrons by energy in an atom such as iron: A $(4, 0, 0, +\frac{1}{2})$, B $(3, 2, 1, -\frac{1}{2})$, C $(3, 1, -1, +\frac{1}{2})$, D $(3, 2, -2, +\frac{1}{2})$. Sums: 4, 5, 4, 5. A and C are tied at 4, and C has the lower $n$. **C < A < B = D**: both are $3d$, with the same energy.

## The numbers of a given electron

**Example 4.** Write possible quantum numbers for the outermost electron of potassium. $[\text{Ar}]\,4s^1$: $(4, 0, 0, \pm\frac{1}{2})$.

**Example 5.** And for the last to enter in chlorine, $3s^2\,3p^5$. $n = 3$, $\ell = 1$. Three went in with spin up, at −1, 0, +1, and then two with spin down: the fifth can be $(3, 1, 0, -\frac{1}{2})$. (The order of $m_\ell$ is a convention.)

**Example 6. Unpaired electrons.** Nitrogen, $2p^3$: 3, one in each. Oxygen, $2p^4$: 2. Iron, $3d^6$: 4. $\mathrm{Fe^{3+}}$, $3d^5$: 5. An atom with unpaired electrons is **paramagnetic**: a magnet attracts it. Pour liquid oxygen between the poles of a strong magnet, and it stays hanging.

**Two exceptions** you should know: $\mathrm{Cr}$ is $[\text{Ar}]\,4s^1\,3d^5$ and $\mathrm{Cu}$ is $[\text{Ar}]\,4s^1\,3d^{10}$. A subshell that is half full or full is somewhat more stable.

**In ions** of transition metals, the $4s$ leaves **first**. $\mathrm{Fe}$: $4s^2\,3d^6$; $\mathrm{Fe^{2+}}$: $3d^6$.

## Your turn

**What values can the second quantum number have if n is 3?** It can be 0, 1 or 2, which correspond to the 3s, 3p and 3d subshells.

**Why can an orbital hold only two electrons?** Its three quantum numbers are already fixed, so the spin must be different, and it has only two values.

**Why is the 4s subshell filled before the 3d?** Its sum n + ℓ is 4 and that of 3d is 5, so it has less energy.

**What does Hund's rule say?** The electrons spread out over orbitals of the same energy, one in each with the same spin, before pairing up.

**Which electrons does an iron atom lose first?** Those of the 4s subshell, although it was filled before the 3d.

## What to take away

$n$ gives the shell, $\ell$ from 0 to $n - 1$ the shape, $m_\ell$ from $-\ell$ to $+\ell$ the direction, and $m_s = \pm\frac{1}{2}$ the spin. Check them in that order to see if a set is allowed. No two electrons share all four, so a subshell holds $2(2\ell + 1)$ and a shell $2n^2$. They are filled by $n + \ell$, spread out before pairing, and in transition ions the $s$ electrons leave first.
