---
title: "Solubility Products and Precipitation"
level: 3
subject: chemistry
unit: "D"
order: 3
status: "available"
video: null
duration: null
cover: "Whether a precipitate forms is decided by one comparison, and getting that comparison right is worth more than memorizing ten solubility rules."
---
Pour a solution of silver nitrate into a solution of sodium chloride and
white curdles appear immediately.

And pour the same two solutions together, but much more dilute, and
nothing at all happens. And the difference between those two outcomes is a
single number compared against a single number.

## The equilibrium at the bottom of it

**A solubility equilibrium exists when a chemical compound in the solid
state is in chemical equilibrium with a solution containing the compound.
This type of equilibrium is an example of dynamic equilibrium in that some
individual molecules migrate between the solid and solution phases such
that the rates of dissolution and precipitation are equal to one another.
When equilibrium is established and the solid has not all dissolved, the
solution is said to be saturated.**

**And when a salt dissolves it does not simply disappear, it splits into
ions, and that is what makes the equilibrium constant a special one.**

For a chemical equilibrium $\mathrm{A}_p\mathrm{B}_q \rightleftharpoons p\mathrm{A} + q\mathrm{B}$,
the solubility product, Ksp for the compound AₚB_q is defined as:


$$
K_{sp} = [\mathrm{A}]^p[\mathrm{B}]^q
$$


where [A] and [B] are the concentrations of A and B in a saturated
solution.

**And there is one detail in that definition that carries a lot of
weight, and it is easy to miss.** The activity of a pure solid is, by
definition, equal to one, so it is omitted from the defining expression.
**And that is why Ksp does not depend on how much solid you have.** Adding
more solid to a saturated solution does not change the equilibrium, it
just means there is more of it sitting there undissolved.

## Worked calculation: the solubility of silver chloride

**And silver chloride is the classic, because its numbers are small and
clean.**

**And the solubility product of AgCl is 1.77 × 10⁻¹⁰ at 25 °C**, and
the dissolution is:


$$
\mathrm{AgCl(s) \rightleftharpoons Ag^+(aq) + Cl^-(aq)}
$$


**And the expression is:**


$$
K_{sp} = [\mathrm{Ag}^+][\mathrm{Cl}^-]
$$


**And if you put solid silver chloride in pure water, then by the 1:1
stoichiometry the two ion concentrations are equal.** Let the concentration
of silver be x. Then:


$$
K_{sp} = x \times x = x^2 = 1.77\times10^{-10}
$$



$$
\text{Solubility} = x = \sqrt{K_{sp}} = 1.33\times10^{-5}\ \text{mol dm}^{-3}
$$


**And the second calculation is the one that matters in practice, and it
is the common-ion effect.** The common-ion effect is the effect of
decreased solubility of one salt when another salt that has an ion in
common with it is also present.

**And so here is the same solid, but with 0.010 mol dm⁻³ of sodium
chloride already dissolved in the water.** The silver chloride that
dissolves adds x of silver and x of chloride on top of the 0.010 of
chloride already there:


$$
K_{sp} = x(0.010 + x) = 1.77\times10^{-10}
$$


**And this is a quadratic in x:**


$$
x^2 + 0.010x - 1.77\times10^{-10} = 0
$$


**And in the case of silver chloride, $x^2$ is very much smaller than
0.010x, so the first term can be ignored, which gives:**


$$
\text{Solubility} = x = \frac{K_{sp}}{0.010\ \text{M}} = 1.77\times10^{-8}\ \text{mol dm}^{-3}
$$


**And that is a reduction by a factor of about 750, from 1.33 × 10⁻⁵ to
1.77 × 10⁻⁸.** **And this is not an academic trick. In gravimetric analysis
for silver, the reduction in solubility due to the common ion effect is
used to ensure "complete" precipitation of AgCl.** Any silver left in
solution would be lost when the precipitate is filtered off, and the
common ion makes sure there is essentially none left.

## Will a precipitate form? The comparison that decides it

**And the practical question is not "what is the solubility" but "does a
precipitate form when I mix these two solutions", and that is decided by
comparing the ion product with the solubility product.**

**And the rule is this. If the ion product Q is less than Ksp, no
precipitate forms. If Q is greater than Ksp, a precipitate forms. If Q
equals Ksp, the solution is exactly saturated.**

**And here is the worked example.** You have 100 cm³ of 0.0100 mol dm⁻³
silver nitrate and you add it to 100 cm³ of 0.0100 mol dm⁻³ sodium
chloride. Will a precipitate form?

**And the first step is to work out what the concentrations would be if
nothing happened.** When the two 100 cm³ portions mix, the total volume
becomes 200 cm³, so everything is diluted by a factor of two:


$$
[\mathrm{Ag}^+] = 0.0100 \times \frac{100}{200} = 0.00500\ \text{mol dm}^{-3}
$$



$$
[\mathrm{Cl}^-] = 0.0100 \times \frac{100}{200} = 0.00500\ \text{mol dm}^{-3}
$$


**And the second step is the ion product:**


$$
Q = [\mathrm{Ag}^+][\mathrm{Cl}^-] = 0.00500 \times 0.00500 = 2.50\times10^{-5}
$$


**And the third step is the comparison:**


$$
Q = 2.50\times10^{-5} \gg K_{sp} = 1.77\times10^{-10}
$$


**And so a precipitate forms, and it forms almost immediately, because the
ion product is a hundred thousand times the solubility product.**

**And the same calculation with dilute solutions goes the other way.** If
you mixed 100 cm³ of 1.0 × 10⁻⁵ mol dm⁻³ silver nitrate with 100 cm³ of
1.0 × 10⁻⁵ mol dm⁻³ sodium chloride, then each ion would be at
5.0 × 10⁻⁶ mol dm⁻³, giving Q = 2.5 × 10⁻¹¹, which is *below* Ksp of
1.77 × 10⁻¹⁰. No precipitate forms, and the solution stays clear.

**And that comparison is the whole mechanism of qualitative analysis.**
Adding dilute hydrochloric acid to a solution of silver nitrate gives a
white precipitate of silver chloride, while adding dilute sulfuric acid
gives white barium sulfate, and adding dilute sodium hydroxide to a
solution of iron(III) salts gives a brown precipitate of iron(III)
hydroxide, and every one of those is the same comparison done in a
different order.

## The forms the solubility product takes

**And the stoichiometry of the salt decides the shape of the expression,
and it is worth having all three cases in one place.**

| Salt | Ksp expression | Solubility S |
|---|---|---|
| AgCl, CaSO₄, FePO₄ | $[A][B]$ | $S = \sqrt{K_{sp}}$ |
| Na₂SO₄, Ca(OH)₂ | $[A]^2[B]$ | $S = \sqrt[3]{K_{sp}/4}$ |
| Na₃PO₄, FeCl₃ | $[A]^3[B]$ | $S = \sqrt[4]{K_{sp}/27}$ |

**And the numbers in those cube roots and fourth roots are not arbitrary,
and understanding where they come from is the whole point.** For a salt
that dissociates as A₂B, writing the solubility as S gives [A] = 2S and
[B] = S, so:


$$
K_{sp} = (2S)^2(S) = 4S^3 \quad \Rightarrow \quad S = \sqrt[3]{\frac{K_{sp}}{4}}
$$


**And for A₃B it is [A] = 3S and [B] = S, so $K_{sp} = 27S^4$, giving
$S = \sqrt[4]{K_{sp}/27}$.**

## The other things that change the solubility

**And temperature is the biggest one, and it is the one that has an
industrial use.**

**Solubility is sensitive to changes in temperature. It occurs because
solubility products, like other types of equilibrium constants, are
functions of temperature. In accordance with Le Chatelier's Principle, when
the dissolution process is endothermic (heat is absorbed), solubility
increases with rising temperature. This effect is the basis for the
process of recrystallization, which can be used to purify a chemical
compound.** When dissolution is exothermic (heat is released) solubility
decreases with rising temperature.

**And the classic demonstration of it is sugar.** Sugar is more soluble in
hot water than cool water, and a solution that is saturated at 80 °C and
then cooled to 20 °C will have a large fraction of its sugar crystallize
out, and the crystals carry very little of the impurity with them.

**And there is a second effect that is smaller and more subtle, and it
matters in geology and in pharmacy.** Solubility will increase with
decreasing size of solute particle (or droplet) because of the additional
surface energy. This effect is generally small unless particles become very
small, typically smaller than 1 μm.

**And the third is complexation, and it is how a supposedly insoluble salt
suddenly dissolves.** The addition of a concentrated solution of ammonia to
a suspension of silver chloride dissolves the solid, because a complex
forms:


$$
\mathrm{AgCl(s) + 2NH_3(aq) \rightleftharpoons [Ag(NH_3)_2]^+(aq) + Cl^-(aq)}
$$


**And the addition of water softeners to washing powders to inhibit the
formation of soap scum provides an example of practical application of
this effect**, because the softener binds the calcium ions that would
otherwise precipitate with the soap.

## Your turn

**A: the solubility product of silver bromide is 5.0 × 10⁻¹³. What is its
molar solubility in pure water?** √(5.0 × 10⁻¹³) = 7.07 × 10⁻⁷ mol dm⁻³.

**A: why does the solubility product not depend on how much solid is
present?** Because the activity of a pure solid is defined as one, so the
solid does not appear in the expression at all.

**A: 50.0 cm³ of 0.0020 mol dm⁻³ barium chloride is mixed with 50.0 cm³
of 0.0020 mol dm⁻³ sodium sulfate, and the solubility product of barium
sulfate is 1.1 × 10⁻¹⁰. Does a precipitate form?** After mixing, each
ion is at 1.0 × 10⁻³ mol dm⁻³, so Q = 1.0 × 10⁻⁶, which is greater
than 1.1 × 10⁻¹⁰, and a precipitate forms.

**A: a solution contains 0.010 mol dm⁻³ of both silver and lead ions. Will
silver chloride precipitate if 0.010 mol dm⁻³ of chloride is added?** Q =
0.010 × 0.010 = 1.0 × 10⁻⁴, which is far above 1.77 × 10⁻¹⁰, so yes.

**A: why is recrystallization a good way to purify a solid?** Because
solubility usually rises with temperature, so a hot saturated solution
contains a lot of impurity and a lot of product, and on cooling the
product crystallizes out while most of the impurity stays in the solution.

## What to take away

A solubility product is an equilibrium constant for the dissolution of a
solid, and the pure solid does not appear in it, so the value depends only
on the temperature. The stoichiometry of the salt fixes the shape of the
expression, and the solubility follows from it with a cube root or a
fourth root for the salts that do not dissolve 1:1. The common ion effect
suppresses solubility dramatically, and it is used deliberately in
gravimetric analysis. And whether a precipitate forms at all is decided by
one comparison: the ion product against Ksp.
