---
title: "The Henderson-Hasselbalch Equation"
level: 4
subject: chemistry
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Mix a weak acid with its own salt and the pH stops depending on how much you made. That is worth a whole equation."
---
Mix acetic acid with sodium acetate and the pH does something remarkable:
it hardly matters how much you dilute it.

That is worth an equation, and the equation has a name.

## The equation

**And in chemistry and biochemistry, the pH of weakly acidic chemical
solutions can be estimated using the Henderson–Hasselbalch equation:**


$$
\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[\text{Base}]}{[\text{Acid}]}\right)
$$


**And the equation relates the pH of a weak acid and weak base buffer
solution to the numerical value of the acid dissociation constant, $K_a$,
of the acid, and the ratio of the concentrations of the acid and of its
conjugate base.**

**And the history is worth a paragraph, because the equation was assembled
from two pieces by three people.** In 1908, Henderson derived an equation
to calculate the hydrogen ion concentration of a bicarbonate buffer
solution. In 1909, Sørensen introduced the pH terminology, which allowed
Hasselbalch to re-express Henderson's equation in logarithmic terms,
resulting in the Henderson–Hasselbalch equation.

## Where it comes from

**And the derivation is short, because it is just the equilibrium expression
with logarithms taken.** Starting from:


$$
K_a = \frac{[H^+][A^-]}{[HA]}
$$


**And solving for the hydrogen ion concentration:**


$$
[H^+] = K_a\frac{[HA]}{[A^-]}
$$


**And then taking the negative logarithm of both sides:**


$$
\text{pH} = \text{p}K_a + \log\left(\frac{[A^-]}{[HA]}\right)
$$


**And that is the whole derivation. And the assumptions it rests on are
worth knowing, because they tell you when you can use it.**

**Assumption one: the acid is monobasic and the salt is completely
dissociated in solution.** For example, with sodium acetate,
$Na(CH_3CO_2) \rightarrow Na^+ + CH_3CO_2^-$, the concentration of the
undissociated salt can be ignored. This is a good approximation for highly
soluble salts.

**Assumption two: the self-ionization of water can be ignored.** This is
not, strictly speaking, valid with pH values close to 7, half the value of
$pK_w$, the constant for self-ionization of water.

**Assumption three: the ratio of activity coefficients is constant under
the experimental conditions covered by the calculations.**

**And the equation can also be applied to bases by specifying the
protonated form of the base as the acid.** For example, with an amine,
$RNH_3^+ \rightleftharpoons RNH_2 + H^+$.

**And it can be applied to a polybasic acid only if its consecutive pK
values differ by at least 3. Phosphoric acid is such an acid.**

## Worked calculation

**And here is the standard buffer calculation.** You have 20.0 cm³ of
0.100 mol dm⁻³ acetic acid, with $pK_a = 4.76$, and you add 6.0 cm³ of
0.100 mol dm⁻³ sodium hydroxide.

**And the first thing to notice is that the base and the acid react
completely with each other before anything else happens:**


$$
CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O
$$


**Step one, find the moles of each.**


$$
n(CH_3COOH) = 0.0200 \times 0.100 = 0.00200\ \text{mol}
$$


$$
n(OH^-) = 0.0060 \times 0.100 = 0.00060\ \text{mol}
$$


**Step two, work out what is left.** The hydroxide converts the same amount
of acid to acetate, and the hydroxide is the smaller of the two, so it is
used up entirely:


$$
n(CH_3COOH) = 0.00200 - 0.00060 = 0.00140\ \text{mol}
$$


$$
n(CH_3COO^-) = 0.00060\ \text{mol}
$$


**Step three, put it in the equation.** The ratio of concentrations equals
the ratio of moles, because they are in the same solution and the total
volume cancels:


$$
\text{pH} = 4.76 + \log\left(\frac{0.00060}{0.00140}\right)
$$



$$
\text{pH} = 4.76 + \log(0.4286) = 4.76 - 0.368 = 4.39
$$


**And that is the answer. And the arithmetic is forgiving**, because you
work in moles and never have to worry about the total volume.

## The special case that makes the equation valuable

**And here is where the equation earns its keep, and it is the case where
a buffer is disturbed.**

**And the best demonstration is dilution.** Take the buffer you just made:
0.00140 mol of acetic acid and 0.00060 mol of acetate. Now dilute it with
pure water to ten times its volume.

**And the concentrations both drop by a factor of ten, and the ratio
between them does not change at all.** So the pH does not change at all.
And that is exactly the property that defines a buffer solution: **a
solution whose pH does not change significantly on dilution or if a small
amount of strong acid or base is added to it at constant temperature.**

**And the equation also makes the other special case obvious.** When
$[A^-] = [HA]$, the logarithm is zero and the pH equals the pKa. **And
that is the pH at the half-equivalence point of a titration, and it is the
pH at which the buffer has its greatest capacity.**

## The other use: finding how much to add

**And the equation is also useful for determining the volumes of the
reagents needed before preparing buffer solutions, which prevents
unnecessary waste of chemical reagents that may need to be further
neutralized by even more reagents before they are safe to expose.**

**And here is that calculation.** You want 100 cm³ of a buffer at pH 5.00
from 0.100 mol dm⁻³ acetic acid and 0.100 mol dm⁻³ sodium acetate, with
$pK_a = 4.76$.

**Step one, find the ratio from the equation.**


$$
\frac{[A^-]}{[HA]} = 10^{5.00 - 4.76} = 10^{0.24} = 1.74
$$


**Step two, use the total.** The total concentration of acid plus acetate
must be 0.100 mol dm⁻³, because both stock solutions are 0.100 mol dm⁻³
and the final volume is 100 cm³ whatever the split. So if
$[A^-] = 1.74[HA]$:


$$
1.74[HA] + [HA] = 0.100 \qquad [HA] = 0.0365, \qquad [A^-] = 0.0635
$$


**Step three, the volumes.**


$$
V(\text{acid}) = \frac{0.0365 \times 100}{0.100} = 36.5\ \text{cm}^3
$$


$$
V(\text{acetate}) = 63.5\ \text{cm}^3
$$


**And that is a buffer at pH 5.00, made from 36.5 cm³ of acid and 63.5
cm³ of acetate.**

## Your turn

**A buffer contains 0.020 mol of acid and 0.050 mol of base, with a
pKa of 4.76. What is its pH?** $4.76 + \log(0.050/0.020) = 4.76 + 0.40 =
5.16$.

**What must the ratio of base to acid be for a buffer at pH 4.00 with a
pKa of 4.76?** $10^{4.00 - 4.76} = 0.17$, so about one part base to six
parts acid.

**Why does dilution not change the pH of a buffer?** Because both
concentrations fall by the same factor and the ratio, which is all the
equation uses, is unchanged.

**A weak acid has a pKa of 5.10 and a conjugate base with a pKb of
8.90. What does that tell you?** That $pK_a + pK_b = 14.00$, the relation
for a conjugate acid-base pair in water at 25 °C.

**Can the Henderson-Hasselbalch equation be used for a strong acid?**
Not usefully. A strong acid is fully dissociated, so there is no
undissociated HA left to put in the ratio.

## What to take away

The Henderson-Hasselbalch equation is the equilibrium expression for a
weak acid with logarithms taken, and it turns the ratio of acid to
conjugate base into a pH. Because it depends only on that ratio, a buffer
keeps its pH when it is diluted, and it tells you the pH of any mixture of
a weak acid and its salt without solving an equilibrium at all.
