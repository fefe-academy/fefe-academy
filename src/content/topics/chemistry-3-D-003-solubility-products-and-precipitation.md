---
title: "Solubility Products and Precipitation"
level: 5
subject: chemistry
unit: "F"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Whether a precipitate forms is decided by one comparison, and getting that comparison right is worth more than memorizing ten solubility rules."
---
When does a precipitate form? Pour a solution of silver nitrate into a
solution of sodium chloride and white curds appear at once, because the
product of the two ion concentrations is greater than the solubility
product.

Dilute both solutions until each ion is below about 1.3 × 10⁻⁵ mol dm⁻³
after mixing, and nothing appears at all. Comparing two numbers tells
you in advance which of the two you will see.

## What is a solubility equilibrium and Ksp?

**A solubility equilibrium exists when a chemical compound in the solid state is in contact with a saturated solution of the same compound, and the rate of dissolution equals the rate of crystallization.**

**When a salt dissolves, it splits into its ions, and the equilibrium is written in terms of them.**

For a chemical equilibrium
$\mathrm{A}_p\mathrm{B}_q \rightleftharpoons p\mathrm{A} + q\mathrm{B}$,
the solubility product $K_{sp}$ of the compound
$\mathrm{A}_p\mathrm{B}_q$ is defined as:

$$
K_{sp} = [\mathrm{A}]^p[\mathrm{B}]^q
$$

where [A] and [B] are the concentrations of A and B in a saturated
solution.

**There is one detail in that definition that carries a lot of weight, and it is easy to miss.** The activity of a pure solid is, by definition, equal to one, so it is omitted from the defining expression. **That is why Ksp does not depend on how much solid you have.**

## How do you calculate the solubility of silver chloride?

**Silver chloride is the classic, because its numbers are small and
clean.**

**The solubility product of AgCl is 1.77 × 10⁻¹⁰ at 25 °C**, and
the dissolution is:

$$
\mathrm{AgCl(s) \rightleftharpoons Ag^+(aq) + Cl^-(aq)}
$$

**The expression is:**

$$
K_{sp} = [\mathrm{Ag}^+][\mathrm{Cl}^-]
$$

**If you put solid silver chloride in pure water, then by the 1:1
stoichiometry the concentration of dissolved silver equals the
concentration of dissolved chloride, and both equal the solubility, x:**

$$
K_{sp} = x \times x = x^2 = 1.77\times10^{-10}
$$

$$
\text{Solubility} = x = \sqrt{K_{sp}} = 1.33\times10^{-5}\ \text{mol dm}^{-3}
$$

**The second calculation is the one that matters in practice, and it is the common ion effect.**

**Here is the same solid, but with 0.010 mol dm⁻³ of sodium chloride already dissolved in the water.** The chloride concentration is then 0.010 + x, and the solubility is much lower:

$$
K_{sp} = x(0.010 + x) = 1.77\times10^{-10}
$$

**This is a quadratic in x:**

$$
x^2 + 0.010x - 1.77\times10^{-10} = 0
$$

**In the case of silver chloride, $x^2$ is very much smaller than
0.010x, so the first term can be ignored, which gives:**

$$
\text{Solubility} = x = \frac{K_{sp}}{0.010\ \text{M}} = 1.77\times10^{-8}\ \text{mol dm}^{-3}
$$

**That is a reduction by a factor of about 750, from 1.33 × 10⁻⁵ to 1.77
× 10⁻⁸,** and this is the common-ion effect in action: the chloride
already in the solution holds back the dissolving of the solid.

## How do you decide whether a precipitate forms?

**The practical question is not "what is the solubility" but "does a precipitate form when I mix these two solutions".**

**The rule is this. If the ion product Q is less than Ksp, no
precipitate forms. If Q is greater than Ksp, a precipitate forms. If Q
equals Ksp, the solution is exactly saturated.**

**Here is the worked example.** You have 100 cm³ of 0.0100 mol dm⁻³ silver nitrate mixed with 100 cm³ of 0.0100 mol dm⁻³ sodium chloride:

**The first step is to work out what the concentrations would be if nothing happened,** and that means mixing the volumes and diluting:

$$
[\mathrm{Ag}^+] = 0.0100 \times \frac{100}{200} = 0.00500\ \text{mol dm}^{-3}
$$

$$
[\mathrm{Cl}^-] = 0.0100 \times \frac{100}{200} = 0.00500\ \text{mol dm}^{-3}
$$

**The second step is the ion product:**

$$
Q = [\mathrm{Ag}^+][\mathrm{Cl}^-] = 0.00500 \times 0.00500 = 2.50\times10^{-5}
$$

**The third step is the comparison:**

$$
Q = 2.50\times10^{-5} \gg K_{sp} = 1.77\times10^{-10}
$$

**A precipitate forms, and it forms almost immediately, because the ion product is already five orders of magnitude larger than the solubility product.**

**The same calculation with very dilute solutions goes the other way.**
If you mixed 100 cm³ of 1.0 × 10⁻⁵ mol dm⁻³ silver nitrate with 100 cm³
of 1.0 × 10⁻⁵ mol dm⁻³ sodium chloride, each ion would be at 5.0 × 10⁻⁶
mol dm⁻³. The ion product would be 2.5 × 10⁻¹¹, which is below Ksp, so
nothing would precipitate.

**That comparison is the whole mechanism of qualitative analysis.**
Adding dilute hydrochloric acid to a solution containing silver ions
gives a white precipitate of silver chloride, and adding dilute sulfuric
acid to a solution containing barium ions gives a white precipitate of
barium sulfate. In each test the added ion pushes the ion product above
Ksp.

## What forms can the solubility product take?

**The stoichiometry of the salt decides the shape of the expression, and
it is worth having the common cases in one place.**

| Salt | Ksp expression | Solubility S |
|---|---|---|
| AgCl, BaSO₄, CaSO₄ | $[A][B]$ | $S = \sqrt{K_{sp}}$ |
| Ag₂CrO₄ | $[A]^2[B]$ | $S = \sqrt[3]{K_{sp}/4}$ |
| PbI₂, CaF₂ | $[A][B]^2$ | $S = \sqrt[3]{K_{sp}/4}$ |
| Ag₃PO₄ | $[A]^3[B]$ | $S = \sqrt[4]{K_{sp}/27}$ |
| Fe(OH)₃ | $[A][B]^3$ | $S = \sqrt[4]{K_{sp}/27}$ |

**The 4 and the 27 inside those roots come from the stoichiometry.** A
salt A₂B releases two A ions for every B ion, so with solubility S you
have [A] = 2S and [B] = S:

$$
K_{sp} = (2S)^2(S) = 4S^3 \quad \Rightarrow \quad S = \sqrt[3]{\frac{K_{sp}}{4}}
$$

**For A₃B it is [A] = 3S and [B] = S, so $K_{sp} = 27S^4$, giving
$S = \sqrt[4]{K_{sp}/27}$.**

## What other things can change the solubility?

**Temperature is the biggest one, and it is the one that makes
recrystallization work.**

**Most solids become more soluble as the temperature rises.** They take
in heat as they dissolve, so warming shifts the equilibrium toward the
dissolved ions and the solubility product goes up. A few, such as
calcium hydroxide, release heat as they dissolve and become less soluble
when warmed.

**Lead(II) iodide shows it beautifully.** It is about five times as
soluble in boiling water as it is at room temperature, so a hot
saturated solution drops a shower of glittering golden crystals as it
cools.

**There is a second effect that is smaller and more subtle.** Solubility will increase with decreasing size of solute particle (or droplet) because of the additional surface energy. This effect is generally small unless particles become very small, typically smaller than 1 μm.

**The third is complexation, and it is how a supposedly insoluble salt suddenly dissolves.** Silver chloride dissolves in concentrated ammonia because the ammonia molecules bind the silver ions:

$$
\mathrm{AgCl(s) + 2NH_3(aq) \rightleftharpoons [Ag(NH_3)_2]^+(aq) + Cl^-(aq)}
$$

**The addition of water softeners to laundry detergents to inhibit the
formation of soap scum provides an example of practical application of
this effect,** because the softener binds the calcium ions that would
otherwise precipitate with the soap.

## Your turn

**The solubility product of silver bromide is 5.0 × 10⁻¹³. What is its
molar solubility in pure water?** √(5.0 × 10⁻¹³) = 7.07 × 10⁻⁷ mol dm⁻³.

**Why does the solubility product not depend on how much solid is
present?** Because the activity of a pure solid is defined as one, so the
solid does not appear in the expression at all.

**50.0 cm³ of 0.0020 mol dm⁻³ barium chloride is mixed with 50.0 cm³ of
0.0020 mol dm⁻³ sodium sulfate. Does barium sulfate, with Ksp = 1.1 ×
10⁻¹⁰, precipitate?** Mixing halves both concentrations, so the ion
product is (0.0010)(0.0010) = 1.0 × 10⁻⁶, which is far above Ksp, and
barium sulfate precipitates.

**A solution contains 0.010 mol dm⁻³ of both silver and lead ions. Will
silver chloride precipitate if 0.010 mol dm⁻³ of chloride is added?** Q =
0.010 × 0.010 = 1.0 × 10⁻⁴, which is far above 1.77 × 10⁻¹⁰, so yes. The
lead ions stay in solution, because 0.010 × 0.010² = 1.0 × 10⁻⁶ is below
the 1.7 × 10⁻⁵ of lead(II) chloride.

**Why is recrystallization a good way to purify a solid?** Because
solubility usually increases sharply with temperature, so when a hot
saturated solution cools, the pure solid crystallizes out while the
small amounts of impurity stay dissolved.

## What to take away

A solubility product is an equilibrium constant for the dissolution of a solid, and the first thing to understand is that it does not depend on how much solid is present. A saturated solution has a fixed ion product, whatever the excess solid lying at the bottom of it. Adding a common ion lowers the solubility, and comparing the ion product against Ksp tells you whether a precipitate will form before you mix anything.
