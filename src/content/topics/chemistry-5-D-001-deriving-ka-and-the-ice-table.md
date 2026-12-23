---
title: "Deriving Ka and the ICE Table"
level: 5
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "The acid constant is a free energy in disguise, and the ICE table is the bridge between that number and a pH you can measure."
---
Where does the number that says how strong an acid is come from? It is a
thermodynamic quantity, and you can derive it from the same free energy
that every other equilibrium constant comes from.

## What do acids do, and what does Ka record?

**In the Brønsted and Lowry picture, an acid is a proton donor and a base is a proton acceptor, and the reaction between them is a proton transfer:**

$$
\text{acid} + \text{base} \rightleftharpoons \text{conjugate base} + \text{conjugate acid}
$$

**For an acid $\mathrm{HA}$ in water, the base is the water itself, and the conjugate acid is the hydronium ion $\mathrm{H_3O^+}$, because a naked proton does not exist in solution.** The equilibrium constant for that proton transfer is the acid dissociation constant:

$$
K_a = \frac{[\mathrm{A^-}][\mathrm{H^+}]}{[\mathrm{HA}]}
$$

**Where does that expression come from?** It comes from the chemical potential of each species, which is its standard chemical potential plus $RT$ times the logarithm of its activity. At equilibrium the sum of the stoichiometric coefficients times the chemical potentials of the products equals the same sum for the reactants, and rearranging that condition gives

$$
\Delta G^{\circ} = -RT \ln K
$$

**For the dissociation of acetic acid, which has $K_a = 1.8 \times 10^{-5}$:**

$$
\Delta G^{\circ} = -(8.314\ \text{J mol}^{-1}\text{K}^{-1})(298.15\ \text{K})\ln(1.8 \times 10^{-5}) = +27.1\ \text{kJ/mol}
$$

**The dissociation costs 27 kJ/mol of free energy, and that number is why acetic acid is only partly dissociated.** The familiar shorthand is $\text{p}K_a = -\log_{10} K_a$, which for acetic acid gives 4.74.

**A small $K_a$ means a weak acid and a large one means a strong acid.
An acid with a $\text{p}K_a$ well below zero gives its proton to water
completely, so in water all such acids look equally strong.** That is
the leveling effect. Hydrochloric acid has a $\text{p}K_a$ of about −6
and perchloric acid about −10, yet solutions of the two at the same
concentration have the same pH. The strongest acid that can exist in
water is the hydronium ion itself.

## How does an ICE table connect equilibrium to numbers?

**The equilibrium expression on its own tells you nothing about the numbers, and the tool that connects them is the ICE table: Initial, Change, Equilibrium.** The method is to write the balanced dissociation, fill in what you know at the start, let a symbol stand for what changes, and use the fact that the stoichiometry fixes the size of every change.

**Here is 0.100 mol/L of acetic acid, with $K_a = 1.8 \times 10^{-5}$:**

| | $\mathrm{CH_3COOH}$ | $\mathrm{H^+}$ | $\mathrm{CH_3COO^-}$ |
| --- | --- | --- | --- |
| Initial (mol/L) | 0.100 | 0 | 0 |
| Change (mol/L) | $-x$ | $+x$ | $+x$ |
| Equilibrium (mol/L) | $0.100 - x$ | $x$ | $x$ |

**Substituting the equilibrium row into the expression for $K_a$ gives:**

$$
1.8 \times 10^{-5} = \frac{x \times x}{0.100 - x} \approx \frac{x^2}{0.100}
$$

**That last step is the approximation that saves the arithmetic, and it is only allowed when $x$ is small compared with 0.100.** Solving gives

$$
x = \sqrt{(1.8 \times 10^{-5})(0.100)} = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}\ \text{mol/L}
$$

**$\text{pH} = -\log_{10}(1.34 \times 10^{-3}) = 2.87$.** The check on the approximation is the percentage of the acid that dissociated, which is $(1.34 \times 10^{-3}/0.100) \times 100 = 1.3\%$, and anything under about 5% is safe.

**When it is not safe, you go back to the quadratic $x^2 + K_a x - K_a C_0 = 0$, whose physical root is:**

$$
x = \frac{-K_a + \sqrt{K_a^2 + 4K_a C_0}}{2}
$$

## What happens when phosphoric acid's answer is not small?

**Phosphoric acid, the source of most phosphate fertilizers, is
polyprotic, which means it can lose three protons in three separate
steps.** The three dissociation constants are

$$
\text{p}K_{a1} = 2.148 \qquad \text{p}K_{a2} = 7.20 \qquad \text{p}K_{a3} = 12.35
$$

**The constants differ by about five units, and that difference is what
makes the problem manageable.** It means the second and third
dissociations contribute almost nothing to the hydrogen ion
concentration in an acidic solution, because there are already so many
hydrogen ions about. The ratio of the first two constants is
$7.11 \times 10^{-3}/(6.31 \times 10^{-8}) = 1.13 \times 10^{5}$, so the
first dissociation dominates completely.

**For 0.100 mol/L of phosphoric acid, the calculation is exactly the acetic acid calculation with a different constant:**

$$
K_{a1} = 10^{-2.148} = 7.11 \times 10^{-3} = \frac{x^2}{0.100 - x}
$$

**Here the approximation fails, because the naive answer
$x = \sqrt{(7.11 \times 10^{-3})(0.100)} = 0.0267$ is 27% of the acid.**
The quadratic gives the honest number:

$$
x = \frac{-0.00711 + \sqrt{(0.00711)^2 + 4(0.00711)(0.100)}}{2} = \frac{-0.00711 + 0.05380}{2} = 0.02335\ \text{mol/L}
$$

**$\text{pH} = -\log_{10}(0.02335) = 1.63$, where the approximation
would have given 1.57.**

**The pattern of the three constants is worth understanding.** According
to Pauling's rule, the $\text{p}K_a$ of an oxyacid rises by about five
units for each successive proton removed from the same atom, and
phosphoric acid follows that almost exactly, with 2.15, 7.20 and 12.35.
The reason is charge: the second proton has to be pulled off an anion,
which costs energy, and the third has to be pulled off a dianion, which
costs more. The rule fails when an acid changes its structure as it
loses a proton, as vanadic acid does.

**The practical consequence of a gap of four or more units is that you
can treat each species as an acid in its own right.** The share of
$\mathrm{H_2PO_4^-}$ is largest midway between the first two constants, at pH
$(2.15 + 7.20)/2 = 4.7$, and the share of $\mathrm{HPO_4^{2-}}$ is largest at
$(7.20 + 12.35)/2 = 9.8$. Near those two pH values you can crystallize
the salts of each ion.

## Your turn

**Why is the dissociation of an acid often written with $\mathrm{H^+}$ rather
than $\mathrm{H_3O^+}$?** It is shorthand. The proton is always carried by water
as hydronium, so leaving the water out keeps the equation short and
changes none of the numbers.

**What is the $\text{pH}$ of a 0.010 mol/L solution of acetic acid, with
$K_a = 1.8 \times 10^{-5}$, and is the small-$x$ approximation safe?**
$x = \sqrt{(1.8 \times 10^{-5})(0.010)} = 4.24 \times 10^{-4}$ mol/L, so
$\text{pH} = 3.37$. The percentage dissociation is 4.2%, which is just
inside the 5% limit.

**A weak acid has $K_a = 6.3 \times 10^{-5}$. What is its $\text{p}K_a$?** $\text{p}K_a = -\log_{10}(6.3 \times 10^{-5}) = 4.20$.

**Why does the second dissociation contribute so little hydrogen ion in
0.100 mol/L phosphoric acid?** Because the first dissociation has
already put the hydrogen ion concentration up to about 0.023 mol/L. The
second step has $K_{a2} = 6.31 \times 10^{-8}$, so at that concentration
the ratio $[\mathrm{HPO_4^{2-}}]/[\mathrm{H_2PO_4^-}]$ is only $2.7 \times 10^{-6}$.

**An acid has $\Delta G^{\circ} = +15.0$ kJ/mol for its dissociation at
298 K. What is its $K_a$?**
$K_a = e^{-\Delta G^{\circ}/RT} = e^{-15{,}000/(8.314 \times 298.15)} = e^{-6.051} = 2.4 \times 10^{-3}$,
so $\text{p}K_a = 2.63$.

## What to take away

The acid dissociation constant is the equilibrium constant of a proton transfer, and it is fixed by the free energy of that transfer, which is why a $\text{p}K_a$ table is a table of energies in disguise. The ICE table is the bridge between that constant and a concentration you can measure, and the only judgment it asks for is whether the change is small enough to ignore.
