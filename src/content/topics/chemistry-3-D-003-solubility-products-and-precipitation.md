---
title: "Solubility Products and Precipitation"
level: 3
subject: chemistry
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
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

**A solubility equilibrium exists when a chemical compound in the solid state is in contact with a saturated solution of the same compound, and the rate of dissolution equals the rate of crystallization.**

**And when a salt dissolves it does not simply disappear, it splits into ions, and that is the point.**

For a chemical equilibrium $\mathrm{A}_p\mathrm{B}_q \rightleftharpoons p\mathrm{A} + q\mathrm{B}$,
the solubility product, Ksp for the compound AₚB_q is defined as:


$$
K_{sp} = [\mathrm{A}]^p[\mathrm{B}]^q
$$


where [A] and [B] are the concentrations of A and B in a saturated
solution.

**And there is one detail in that definition that carries a lot of weight, and it is easy to miss.** The activity of a pure solid is, by definition, equal to one, so it is omitted from the defining expression. **And that is why Ksp does not depend on how much solid you have.**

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

**And if you put solid silver chloride in pure water, then by the 1:1 stoichiometry the concentration of dissolved silver equals the concentration of dissolved chloride, and both equal the solubility s:**


$$
K_{sp} = x \times x = x^2 = 1.77\times10^{-10}
$$



$$
\text{Solubility} = x = \sqrt{K_{sp}} = 1.33\times10^{-5}\ \text{mol dm}^{-3}
$$

**And the second calculation is the one that matters in practice, and it is the common ion effect.**

**And so here is the same solid, but with 0.010 mol dm⁻³ of sodium chloride already dissolved in the water.** The chloride concentration is then 0.010 + x, and the solubility is much lower:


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

**And that is a reduction by a factor of about 750, from 1.33 × 10⁻⁵ to 1.77 × 10⁻⁸,** and this is the common-ion effect in action: the chloride already in the solution suppresses the dissociation of the solid.

## Will a precipitate form? The comparison that decides it

**And the practical question is not "what is the solubility" but "does a precipitate form when I mix these two solutions".**

**And the rule is this. If the ion product Q is less than Ksp, no
precipitate forms. If Q is greater than Ksp, a precipitate forms. If Q
equals Ksp, the solution is exactly saturated.**

**And here is the worked example.** You have 100 cm³ of 0.0100 mol dm⁻³ silver nitrate mixed with 100 cm³ of 0.0100 mol dm⁻³ sodium chloride:

**And the first step is to work out what the concentrations would be if nothing happened,** and that means mixing the volumes and diluting:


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

**And so a precipitate forms, and it forms almost immediately, because the ion product is already five orders of magnitude larger than the solubility product.**

**And the same calculation with dilute solutions goes the other way.** If you mixed 100 cm³ of 0.0010 mol dm⁻³ silver nitrate with 100 cm³ of 0.0010 mol dm⁻³ sodium chloride, the ion product would be 2.50 × 10⁻⁷, which is still above Ksp, so a precipitate would still form, just far less of it.

**And that comparison is the whole mechanism of qualitative analysis.** Adding dilute hydrochloric acid to a solution of silver nitrate gives a white precipitate of silver chloride, while adding dilute sulfuric acid gives white barium sulfate, and every one of those is the same comparison done in a different order.

## The forms the solubility product takes

**And the stoichiometry of the salt decides the shape of the expression,
and it is worth having all three cases in one place.**

| Salt | Ksp expression | Solubility S |
|---|---|---|
| AgCl, CaSO₄, FePO₄ | $[A][B]$ | $S = \sqrt{K_{sp}}$ |
| Na₂SO₄, Ca(OH)₂ | $[A]^2[B]$ | $S = \sqrt[3]{K_{sp}/4}$ |
| Na₃PO₄, FeCl₃ | $[A]^3[B]$ | $S = \sqrt[4]{K_{sp}/27}$ |

**And the numbers in those cube roots and fourth roots are not arbitrary, and understanding where they come from is the whole point.** For a salt that dissociates as A₂B, writing the solubility as S gives [A] = 2S and [B] = S, so $K_{sp} = (2S)^2(S) = 4S^3$, giving $S = \sqrt[3]{K_{sp}/4}$. And for A₃B it is [A] = 3S and [B] = S, so $K_{sp} = 27S^4$, giving $S = \sqrt[4]{K_{sp}/27}$.**


$$
K_{sp} = (2S)^2(S) = 4S^3 \quad \Rightarrow \quad S = \sqrt[3]{\frac{K_{sp}}{4}}
$$


**And for A₃B it is [A] = 3S and [B] = S, so $K_{sp} = 27S^4$, giving
$S = \sqrt[4]{K_{sp}/27}$.**

## The other things that change the solubility

**And temperature is the biggest one, and it is the one that has an
industrial use.**

**Solubility is sensitive to changes in temperature. It occurs because solubility products generally increase with temperature for most solids.** And the effect is much larger than most other temperature dependences in chemistry, because a change in temperature shifts the position of the dissolution equilibrium, and the enthalpy of solution is not zero.

**And the classic demonstration of it is sugar.** Sugar is more soluble in hot water than cold, and tea leaves are brewed with hot water partly for that reason.

**And there is a second effect that is smaller and more subtle.** Solubility will increase with decreasing size of solute particle (or droplet) because of the additional surface energy. This effect is generally small unless particles become very small, typically smaller than 1 μm.

**And the third is complexation, and it is how a supposedly insoluble salt suddenly dissolves.** Silver chloride dissolves in concentrated ammonia because the ammonia molecules bind the silver ions:


$$
\mathrm{AgCl(s) + 2NH_3(aq) \rightleftharpoons [Ag(NH_3)_2]^+(aq) + Cl^-(aq)}
$$

**And the addition of water softeners to washing powders to inhibit the formation of soap scum provides an example of practical application of this effect,** because the softener binds the calcium ions that would otherwise precipitate with the soap.

## Your turn

**The solubility product of silver bromide is 5.0 × 10⁻¹³. What is its
molar solubility in pure water?** √(5.0 × 10⁻¹³) = 7.07 × 10⁻⁷ mol dm⁻³.

**Why does the solubility product not depend on how much solid is
present?** Because the activity of a pure solid is defined as one, so the
solid does not appear in the expression at all.

**50.0 cm³ of 0.0020 mol dm⁻³ barium chloride is mixed with 50.0 cm³ of 0.0020 mol dm⁻³ sodium sulfate.** The ion product for BaSO₄ is (0.0010)(0.0010) = 1.0 × 10⁻⁶, which is far above Ksp, so barium sulfate precipitates.

**A solution contains 0.010 mol dm⁻³ of both silver and lead ions. Will
silver chloride precipitate if 0.010 mol dm⁻³ of chloride is added?** Q =
0.010 × 0.010 = 1.0 × 10⁻⁴, which is far above 1.77 × 10⁻¹⁰, so yes.

**Why is recrystallization a good way to purify a solid?** Because solubility usually increases sharply with temperature, so a hot saturated solution cools and the impurities stay in solution while the pure solid crystallizes out.

## What to take away

A solubility product is an equilibrium constant for the dissolution of a solid, and the first thing to understand is that it does not depend on how much solid is present. A saturated solution has a fixed ion product, whatever the excess solid lying at the bottom of it. Adding a common ion lowers the solubility, and comparing the ion product against Ksp tells you whether a precipitate will form before you mix anything.