---
title: "Deriving Ka and the ICE Table"
level: 5
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Ka is not a matter of opinion. It is a free energy in disguise, and the ICE table is the bridge between that number and a pH you can measure."
---
The number that decides how acidic a solution is is not a matter of opinion, and it is not even a matter of chemistry in the strict sense: it is a thermodynamic quantity, and it can be derived from the same free energy that every other equilibrium constant comes from.

## What an acid does, and what Ka records

**And in the Brønsted and Lowry picture, an acid is a proton donor and a base is a proton acceptor, and the reaction between them is a proton transfer:**

$$
\text{acid} + \text{base} \rightleftharpoons \text{conjugate base} + \text{conjugate acid}
$$

**And for an acid $HA$ in water, the base is the water itself, and the conjugate acid is the hydronium ion $H_3O^+$, because a naked proton does not exist in solution.** And the equilibrium constant for that proton transfer is the acid dissociation constant:

$$
K_a = \frac{[A^-][H^+]}{[HA]}
$$

**And where does that expression come from?** And it comes from the chemical potential of each species, which is its standard chemical potential plus $RT$ times the logarithm of its activity. And at equilibrium the sum of the stoichiometric coefficients times the chemical potentials of the products equals the same sum for the reactants, and rearranging that condition gives

$$
\Delta G^{\circ} = -RT \ln K
$$

**And for the dissociation of acetic acid, which has $K_a = 1.8 \times 10^{-5}$:**

$$
\Delta G^{\circ} = -(8.314\ \text{J mol}^{-1}\text{K}^{-1})(298.15\ \text{K})\ln(1.8 \times 10^{-5}) = +27.1\ \text{kJ/mol}
$$

**And the dissociation costs 27 kJ/mol of free energy, and that number is why acetic acid is only partly dissociated.** And the familiar shorthand is $\text{p}K_a = -\log_{10} K_a$, which for acetic acid gives 4.74.

**And a small $K_a$ means a weak acid, and a large one means a strong acid, and any acid with a $\text{p}K_a$ below zero is so strong that water cannot tell the difference between it and any other.** And that is the leveling effect: nitric acid, with a $\text{p}K_a$ of about −1.7, is fully dissociated in water, and the strongest acid you can actually work with is the hydronium ion itself.

## The ICE table

**And the equilibrium expression on its own tells you nothing about the numbers, and the tool that connects them is the ICE table: Initial, Change, Equilibrium.** And the method is to write the balanced dissociation, fill in what you know at the start, let a symbol stand for what changes, and use the fact that the stoichiometry fixes the size of every change.

**And here is 0.100 mol/L of acetic acid, with $K_a = 1.8 \times 10^{-5}$:**

| | $CH_3COOH$ | $H^+$ | $CH_3COO^-$ |
| --- | --- | --- | --- |
| Initial (mol/L) | 0.100 | 0 | 0 |
| Change (mol/L) | $-x$ | $+x$ | $+x$ |
| Equilibrium (mol/L) | $0.100 - x$ | $x$ | $x$ |

**And substituting the equilibrium row into the expression for $K_a$ gives:**

$$
1.8 \times 10^{-5} = \frac{x \times x}{0.100 - x} \approx \frac{x^2}{0.100}
$$

**And that last step is the approximation that saves the arithmetic, and it is only allowed when $x$ is small compared with 0.100.** And solving gives

$$
x = \sqrt{(1.8 \times 10^{-5})(0.100)} = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}\ \text{mol/L}
$$

**And so $\text{pH} = -\log_{10}(1.34 \times 10^{-3}) = 2.87$.** And the check on the approximation is the percentage of the acid that dissociated, which is $(1.34 \times 10^{-3}/0.100) \times 100 = 1.3\%$, and anything under about 5% is safe.

**And when it is not safe, you go back to the quadratic $x^2 + K_a x - K_a C_0 = 0$, whose physical root is:**

$$
x = \frac{-K_a + \sqrt{K_a^2 + 4K_a C_0}}{2}
$$

## When the answer is not small: phosphoric acid

**And phosphoric acid is the acid every gardener and every biochemistry student meets first, and it is polyprotic: it can lose three protons in three separate steps.** And the three dissociation constants are

$$
\text{p}K_{a1} = 2.14 \qquad \text{p}K_{a2} = 7.20 \qquad \text{p}K_{a3} = 12.37
$$

**And the constants differ by about five units, and that difference is what makes the problem manageable.** And it means the second and third dissociations contribute almost nothing to the hydrogen ion concentration in an acidic solution, because there is already so much hydrogen about. And the ratio of the first two constants is $7.24 \times 10^{-3}/6.31 \times 10^{-8} = 1.15 \times 10^{5}$, so the first dissociation dominates completely.

**And so for 0.100 mol/L of phosphoric acid, the calculation is exactly the acetic acid calculation with a different constant:**

$$
K_{a1} = 1.0 \times 10^{-2.14} = 7.24 \times 10^{-3} = \frac{x^2}{0.100 - x}
$$

**And here the approximation fails, because the naive answer $x = \sqrt{(7.24 \times 10^{-3})(0.100)} = 0.0269$ is 27% of the acid.** And the quadratic gives the honest number:

$$
x = \frac{-0.00724 + \sqrt{(0.00724)^2 + 4(0.00724)(0.100)}}{2} = \frac{-0.00724 + 0.05430}{2} = 0.02353\ \text{mol/L}
$$

**And so $\text{pH} = -\log_{10}(0.02353) = 1.63$, and not the 1.57 the approximation would have given.**

**And the pattern of the three constants is worth understanding.** And according to Pauling's rule, the $\text{p}K_a$ of an oxyacid rises by about five units for each successive proton removed from the same atom, and phosphoric acid follows that almost exactly, with 2.14, 7.20 and 12.37. And the reason is charge: the second proton has to be pulled off an anion, which costs energy, and the third has to be pulled off a dianion, which costs more. And the rule has an exception whenever a major structural change happens, and an exception is a warning that the structure is more interesting than the number.

**And the practical consequence of a gap of four or more units is that you can treat each species as an acid in its own right.** And salts of $H_2PO_4^-$ can be crystallized out at pH about 5.5, and salts of $HPO_4^{2-}$ at pH about 10, and those two pH values are where the species distribution diagram peaks.

## Your turn

**Why is the dissociation of an acid written with $H^+$ rather than with $H_3O^+$?** Because the hydronium ion is the solvent cation, and every aqueous acid produces the same one. Writing $H^+$ keeps the mass balance simple without changing the chemistry.

**What is the $\text{pH}$ of a 0.010 mol/L solution of acetic acid, and is the approximation safe?** $x = \sqrt{(1.8 \times 10^{-5})(0.010)} = 4.24 \times 10^{-4}$ mol/L, so $\text{pH} = 3.37$. The percentage dissociation is 4.2%, which is just inside the 5% limit.

**A weak acid has $K_a = 6.3 \times 10^{-5}$. What is its $\text{p}K_a$?** $\text{p}K_a = -\log_{10}(6.3 \times 10^{-5}) = 4.20$.

**Why does the second dissociation of phosphoric acid contribute so little hydrogen ion in an acidic solution?** Because the first dissociation has already put the hydrogen ion concentration up to about 0.024 mol/L, and the second step has $K_{a2} = 6.31 \times 10^{-8}$, which at that hydrogen ion concentration puts the ratio $[HPO_4^{2-}]/[H_2PO_4^-]$ at only $2.7 \times 10^{-6}$.

**An acid has $\Delta G^{\circ} = +15.0$ kJ/mol for its dissociation at 298 K. What is its $K_a$?** $K_a = e^{-\Delta G^{\circ}/RT} = e^{-15000/(8.314 \times 298.15)} = e^{-6.052} = 2.4 \times 10^{-3}$, so $\text{p}K_a = 2.63$.

## What to take away

The acid dissociation constant is the equilibrium constant of a proton transfer, and it is fixed by the free energy of that transfer, which is why a $\text{p}K_a$ table is a table of energies in disguise. The ICE table is the bridge between that constant and a concentration you can measure, and the only judgment it asks for is whether the change is small enough to ignore.
