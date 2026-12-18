---
title: "Weak Acids and the Acid Dissociation Constant"
level: 4
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A weak acid does not fall apart in water. It falls apart a little, and how much is a number you can look up."
---
Hydrochloric acid in water is gone. There is no HCl left, only hydronium
ions and chloride ions.

Acetic acid in water is not gone. Most of the molecules are still intact,
and a small fraction have given up a proton.

And that difference is the whole subject, and it has a number attached
to it.

## The equilibrium

**And the equilibrium of a weak acid in water is written like this:**


$$
HA \rightleftharpoons A^- + H^+
$$


**And the acid dissociation constant is the equilibrium constant for this
reaction.** In chemistry, an acid dissociation constant, also known as
acidity constant or acid-ionization constant, denoted $K_a$, is a
quantitative measure of the strength of an acid in solution.

**And the definition is:**


$$
K_a = \frac{[A^-][H^+]}{[HA]}
$$


**And the quantities in square brackets are the molar concentrations of the
species at equilibrium.** And the system is said to be in equilibrium when
the concentrations of its components do not change over time, because both
forward and backward reactions are occurring at the same rate.

**And the key point about a weak acid is that it is a reversible process
that reaches an equilibrium, not a one-way reaction.** The acid molecules
that dissociate are constantly being re-formed by the reverse reaction, and
at equilibrium the two rates are equal.

**And a lower $K_a$ corresponds to a weaker acid, an acid that is less
dissociated at equilibrium.**

## pKa, and why chemists use it

**And the logarithmic form is the one you will actually use:**


$$
pK_a = -\log_{10}K_a = \log_{10}\frac{[HA]}{[A^-][H^+]}
$$


**And the form of $pK_a$ is often used because it provides a convenient
logarithmic scale, and a lower $pK_a$ corresponds to a stronger acid.**

**And here are the numbers you should know.**

**And for acetic acid, $K_a = 1.8 \times 10^{-5}$, so $pK_a = 4.7$.** And
the carboxylic acid article gives the slightly different figure of 4.76
for acetic acid, and 3.75 for formic acid. And trifluoroacetic acid, with
a trifluoromethyl substituent, has a $pK_a$ of 0.23.

**And those numbers show the structural trend at once.** Electron-withdrawing
substituents give stronger acids, and electron-donating substituents give
weaker ones. Formic acid has no substituent at all and sits between acetic
acid and the fluorinated one.

**And there is an important number for how weak weak acids actually are.**
At room temperature, in a 1-molar solution of acetic acid, only 0.001% of
the acid are dissociated, which is $10^{-5}$ moles out of 1 mol.

**And the pKa also depends on molecular structure of the acid in many
ways.** Other structural factors that influence the magnitude of the acid
dissociation constant include inductive effects, mesomeric effects, and
hydrogen bonding. And Pauling proposed rules for estimating pKa values
based on the number of =O and −OH groups in oxyacids.

**And the pKa changes with temperature, and the direction is predictable.**
When the reaction is endothermic, $K_a$ increases and $pK_a$ decreases
with increasing temperature; the opposite is true for exothermic reactions.

## Worked calculation

**And here is the calculation that shows what a weak acid actually does.**

**Question: what is the pH of a 0.100 mol dm⁻³ solution of acetic acid,
for which $K_a = 1.8 \times 10^{-5}$?**

**Step one, write the equilibrium.** The acid is acetic acid,
$CH_3COOH$, and the equilibrium is:


$$
CH_3COOH + H_2O \rightleftharpoons CH_3COO^- + H_3O^+
$$


**Step two, set up the table.** Let $x$ be the concentration of acid that
dissociates.

| | $CH_3COOH$ | $CH_3COO^-$ | $H_3O^+$ |
|---|---|---|---|
| initial / mol dm⁻³ | 0.100 | 0 | 0 |
| change / mol dm⁻³ | $-x$ | $+x$ | $+x$ |
| equilibrium / mol dm⁻³ | $0.100 - x$ | $x$ | $x$ |

**And note that the water is left out of the table**, because the amount
of it that dissociates is negligible compared with the acid.

**Step three, substitute into the expression for $K_a$:**


$$
K_a = \frac{x \times x}{0.100 - x} = \frac{x^2}{0.100 - x} = 1.8 \times 10^{-5}
$$


**Step four, make the approximation.** Here is the move that saves the
arithmetic, and it has to be justified rather than assumed. If $x$ is
small compared with 0.100, then $0.100 - x \approx 0.100$, and:


$$
x^2 = (1.8 \times 10^{-5})(0.100) = 1.8 \times 10^{-6}
$$



$$
x = \sqrt{1.8 \times 10^{-6}} = 1.34 \times 10^{-3}\ \text{mol dm}^{-3}
$$


**Step five, check the approximation.** $x/0.100 = 1.34\%$, which is well
under the 5% rule of thumb. The approximation is justified, so the answer
stands.

**Step six, the pH.**


$$
\text{pH} = -\log_{10}(1.34 \times 10^{-3}) = 2.87
$$


**And the answer is worth checking against what you already know.** A
0.100 mol dm⁻³ solution of a strong acid would have a pH of 1.00. **And
the weak acid is nearly two pH units less acidic than the strong one, even
at the same concentration**, because only about one per cent of the acid
has actually dissociated.

**And if the approximation had not been justified, you would have had to
solve the quadratic.** Setting $x^2 = K_a(0.100 - x)$ gives
$x^2 + 1.8 \times 10^{-5}x - 1.8 \times 10^{-6} = 0$, and the positive
root is $x = 1.328 \times 10^{-3}$.

**And the general result is worth stating, because it is the shape of
almost every weak acid calculation:**


$$
[H^+] \approx \sqrt{K_a \times c}
$$


**And you can see the two competing effects in that formula.** A bigger
$K_a$ gives more dissociation, and a bigger concentration $c$ gives more
dissociation too, because there is more acid to dissociate and the
equilibrium shifts to the right.

## Where the constant comes from

**And the acid dissociation constant for an acid is a direct consequence
of the underlying thermodynamics of the dissociation reaction, and the
pKa value is directly proportional to the standard Gibbs free energy change
for the reaction.** And that is why pKa is such a useful number: it is the
free energy of ionization, compressed onto a scale you can read.

**And experimentally, pKa values can be determined by potentiometric (pH)
titration**, although for values of pKa less than about 2 or more than
about 11, spectrophotometric or NMR measurements may be required.

**And the quantitative behavior of acids and bases in solution can be
understood only if their pKa values are known.** The pH of a solution can
be predicted when the analytical concentration and pKa values of all acids
and bases are known, and conversely the equilibrium concentrations can be
calculated when the pH is known.

## Your turn

**What is the pKa of an acid whose $K_a$ is $3.2 \times 10^{-5}$?**
$-\log(3.2 \times 10^{-5}) = 4.49$.

**Which is the stronger acid, one with $K_a = 10^{-3}$ or one with
$K_a = 10^{-7}$?** The first, by a factor of 10,000 in $K_a$.

**A weak acid has $K_a = 2.5 \times 10^{-5}$. What is the pH of a
0.010 mol dm⁻³ solution?** $[H^+] = \sqrt{(2.5 \times 10^{-5})(0.010)} =
5.0 \times 10^{-4}$, so pH = 3.30. The dissociation is 5%, right on the
limit, so solve the quadratic for a precise answer.

**Why does the pH of an acid solution rise when the temperature
rises?** Because the dissociation of most weak acids is endothermic, so
warming shifts the equilibrium to the right and $K_a$ increases.

**What is the pH of a solution of a weak acid at the point where half
of it has dissociated?** It equals the pKa, because at that point $[HA] =
[A^-]$ and the equilibrium expression collapses to $K_a = [H^+]$.

## What to take away

A weak acid is in equilibrium with its ions, and $K_a$ is the number that
says where that equilibrium sits. The pKa is the same information on a
logarithmic scale, and a pKa of 4.76 for acetic acid against 3.75 for
formic acid against 0.23 for trifluoroacetic acid is the structural trend
in one line. For a weak acid in water the whole calculation reduces to
$[H^+] \approx \sqrt{K_a c}$, provided the dissociation is under about
five per cent.
