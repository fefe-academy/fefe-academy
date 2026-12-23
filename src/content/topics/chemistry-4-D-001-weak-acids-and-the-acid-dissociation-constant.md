---
title: "Weak Acids and the Acid Dissociation Constant"
level: 4
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Only a few of the molecules of a weak acid come apart in water, and how many is a number you can look up."
---
What happens to an acid in water? Hydrochloric acid disappears
completely. No HCl is left, only hydronium ions and chloride ions.

Acetic acid behaves differently. Most of its molecules are still intact,
and a small fraction have given up a proton.

That difference is the whole subject, and it has a number attached
to it.

## What does equilibrium mean for a weak acid?

**The equilibrium of a weak acid in water is written like this:**

$$
\mathrm{HA} \rightleftharpoons \mathrm{A^-} + \mathrm{H^+}
$$

**The acid dissociation constant is the equilibrium constant for this
reaction.** In chemistry, an acid dissociation constant, also known as
acidity constant or acid-ionization constant, denoted $K_a$, is a
quantitative measure of the strength of an acid in solution.

**The definition is:**

$$
K_a = \frac{[\mathrm{A^-}][\mathrm{H^+}]}{[\mathrm{HA}]}
$$

**The quantities in square brackets are the molar concentrations of the
species at equilibrium.** The system is said to be in equilibrium when
the concentrations of its components do not change over time, because both
forward and backward reactions are occurring at the same rate.

**The key point about a weak acid is that its dissociation is reversible
and reaches an equilibrium.** The acid molecules that dissociate are
constantly being re-formed by the reverse reaction, and at equilibrium
the two rates are equal.

**A lower $K_a$ corresponds to a weaker acid, an acid that is less
dissociated at equilibrium.**

## What is pKa, and why do chemists use it?

**The logarithmic form is the one you will actually use:**

$$
\text{p}K_a = -\log_{10}K_a = \log_{10}\frac{[\mathrm{HA}]}{[\mathrm{A^-}][\mathrm{H^+}]}
$$

**The form of $\text{p}K_a$ is often used because it provides a convenient
logarithmic scale, and a lower $\text{p}K_a$ corresponds to a stronger acid.**

**Here are the numbers you should know.**

**For acetic acid, $K_a$ is about $1.8 \times 10^{-5}$, and precise
tables give its $\text{p}K_a$ as 4.76.** Formic acid has a $\text{p}K_a$ of 3.75, and
trifluoroacetic acid, with a trifluoromethyl substituent, has a $\text{p}K_a$
of 0.23.

**Those numbers show the structural trend at once.** Electron-withdrawing
substituents give stronger acids, and electron-donating substituents give
weaker ones. Formic acid has no substituent at all and sits between acetic
acid and the fluorinated one.

**It is worth seeing how weak a weak acid actually is.** At room
temperature, in a 1-molar solution of acetic acid, only about 0.4% of
the acid is dissociated, which is $4 \times 10^{-3}$ moles out of 1 mol.

**The $\text{p}K_a$ depends on the structure of the acid in other ways too.**
Mesomeric effects and hydrogen bonding both change it. Pauling proposed
rules for estimating the $\text{p}K_a$ of an oxyacid from the number of =O and
−OH groups in it.

**The pKa changes with temperature, and the direction is predictable.**
When the reaction is endothermic, $K_a$ increases and $\text{p}K_a$ decreases
with increasing temperature; the opposite is true for exothermic reactions.

## How do you calculate the pH of acetic acid?

**Question: what is the pH of a 0.100 mol dm⁻³ solution of acetic acid,
for which $K_a = 1.8 \times 10^{-5}$?**

**Step one, write the equilibrium.** The acid is acetic acid,
$\mathrm{CH_3COOH}$, and the equilibrium is:

$$
\mathrm{CH_3COOH} + \mathrm{H_2O} \rightleftharpoons \mathrm{CH_3COO^-} + \mathrm{H_3O^+}
$$

**Step two, set up the table.** Let $x$ be the concentration of acid that
dissociates.

| | $\mathrm{CH_3COOH}$ | $\mathrm{CH_3COO^-}$ | $\mathrm{H_3O^+}$ |
|---|---|---|---|
| initial / mol dm⁻³ | 0.100 | 0 | 0 |
| change / mol dm⁻³ | $-x$ | $+x$ | $+x$ |
| equilibrium / mol dm⁻³ | $0.100 - x$ | $x$ | $x$ |

**Note that the water is left out of the table**, because the amount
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

**The answer is worth checking against what you already know.** A 0.100
mol dm⁻³ solution of a strong acid would have a pH of 1.00. **The weak
acid is nearly two pH units less acidic than the strong one, even at the
same concentration**, because only about one percent of the acid has
actually dissociated.

**If the approximation had not been justified, you would have had to
solve the quadratic.** Setting $x^2 = K_a(0.100 - x)$ gives
$x^2 + 1.8 \times 10^{-5}x - 1.8 \times 10^{-6} = 0$, and the positive
root is $x = 1.333 \times 10^{-3}$, which gives a pH of 2.88, almost
exactly the same.

**The general result is worth stating, because it is the shape of
almost every weak acid calculation:**

$$
[\mathrm{H^+}] \approx \sqrt{K_a \times c}
$$

**You can see two effects in that formula.** A bigger $K_a$ gives more
hydrogen ions, and so does a bigger concentration $c$. The rise with
concentration is slow, though, because of the square root: four times as
much acid gives only twice as many hydrogen ions, so a smaller
percentage of the acid is dissociated.

## Where does the acid dissociation constant come from?

**The acid dissociation constant for an acid is a direct consequence
of the underlying thermodynamics of the dissociation reaction, and the
pKa value is directly proportional to the standard Gibbs free energy change
for the reaction.** That is why pKa is such a useful number: it is the
free energy of ionization, compressed onto a scale you can read.

**Experimentally, pKa values can be determined by potentiometric (pH)
titration**, although for values of pKa less than about 2 or more than
about 11, spectrophotometric or NMR measurements may be required.

**The quantitative behavior of acids and bases in solution can be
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
0.010 mol dm⁻³ solution?** $[\mathrm{H^+}] = \sqrt{(2.5 \times 10^{-5})(0.010)} =
5.0 \times 10^{-4}$, so pH = 3.30. The dissociation is 5%, right on the
limit, so solve the quadratic for a precise answer.

**The dissociation of a certain weak acid is endothermic. What happens
to the pH of its solution when it is warmed?** It falls. Warming shifts
an endothermic equilibrium to the right, so $K_a$ rises and more
hydrogen ions are released.

**What is the pH of a solution of a weak acid at the point where half
of it has dissociated?** It equals the pKa, because at that point $[\mathrm{HA}] =
[\mathrm{A^-}]$ and the equilibrium expression collapses to $K_a = [\mathrm{H^+}]$.

## What to take away

A weak acid is in equilibrium with its ions, and $K_a$ is the number
that says where that equilibrium sits. The pKa is the same information
on a logarithmic scale, and a pKa of 4.76 for acetic acid against 3.75
for formic acid against 0.23 for trifluoroacetic acid is the structural
trend in one line. For a weak acid in water the whole calculation
reduces to $[\mathrm{H^+}] \approx \sqrt{K_a c}$, provided the dissociation is
under about five percent.
