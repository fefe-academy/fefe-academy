---
title: "Solubility Products and the Common Ion"
level: 5
subject: chemistry
unit: "F"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Even the most insoluble salt dissolves a little. Find how much, whether a solid will fall and how to make it dissolve less, or much more."
---
Your teeth are made of a salt that doesn't dissolve. Fortunately. Or rather: it dissolves so little that you don't notice, until bacteria leave acid on it every time you have a candy. Then it does, and a hole appears. All of dentistry fits in one constant with a lot of zeros after the point. Here is how you use it.

## What is the solubility product?

A sparingly soluble salt is at equilibrium with its ions.

$$
\mathrm{Ag_2CrO_4(s) \rightleftharpoons 2\,Ag^{+}(aq) + CrO_4^{2-}(aq)}
$$

$$
K_{sp} = [\text{Ag}^+]^2[\text{CrO}_4^{2-}]
$$

## How do you go from Ksp to solubility?

Call $s$ the moles of salt dissolved per liter. The ions are the subscripts times $s$.

| Type | Example | $K_{sp}$ | $s$ |
| --- | --- | --- | --- |
| AB | $\mathrm{AgCl}$, $\mathrm{BaSO_4}$ | $s^2$ | $\sqrt{K_{sp}}$ |
| $\mathrm{A_2B}$, $\mathrm{AB_2}$ | $\mathrm{Ag_2CrO_4}$, $\mathrm{PbI_2}$ | $4s^3$ | $\sqrt[3]{K_{sp}/4}$ |
| $\mathrm{AB_3}$ | $\mathrm{Fe(OH)_3}$ | $27s^4$ | $\sqrt[4]{K_{sp}/27}$ |
| $\mathrm{A_2B_3}$ | $\mathrm{As_2S_3}$ | $108s^5$ | $\sqrt[5]{K_{sp}/108}$ |

**Problem 1.** $\mathrm{AgCl}$, $1.8 \times 10^{-10}$, and $\mathrm{Ag_2CrO_4}$, $1.1 \times 10^{-12}$. Which one dissolves more? $s_1 = 1.3 \times 10^{-5}$. $s_2 = \sqrt[3]{2.75 \times 10^{-13}} = 6.5 \times 10^{-5}$ mol/L. **The second**, although its $K_{sp}$ is smaller. You can only compare the constants directly if the salts are of the same type.

**Problem 2. From grams.** 0.68 g of $\mathrm{CaSO_4}$ (136 g/mol) dissolve per liter. $s = 5.0 \times 10^{-3}$. $K_{sp} = 2.5 \times 10^{-5}$.

## What does a common ion do?

If the water already has one of the ions, less dissolves. Le Chatelier pushes back.

**Problem 3.** Solubility of $\mathrm{AgCl}$ in $\mathrm{NaCl}$ 0.10 mol/L. $[\text{Cl}^-] = 0.10 + s \approx 0.10$. $s = \frac{1.8 \times 10^{-10}}{0.10} = 1.8 \times 10^{-9}$ mol/L: 7,000 times less than in pure water.

**Problem 4.** $\mathrm{Mg(OH)_2}$, $K_{sp} = 5.6 \times 10^{-12}$. (a) In water: $s = 1.1 \times 10^{-4}$, $[\text{OH}^-] = 2.2 \times 10^{-4}$, pH 10.3. (b) At pH 12: $[\text{OH}^-] = 0.01$, $s = 5.6 \times 10^{-8}$. (c) At pH 9: $[\text{OH}^-] = 10^{-5}$, $s = 0.056$. Watch the squares.

![Two beakers with a solid at the bottom. In pure water, some ions swim above it. In the one with added chloride, there are many chlorides and hardly any silver, and more solid.](/figures/common-ion.svg)

## Will a solid fall?

Calculate $Q$ with the concentrations **after mixing**.

- $Q > K_{sp}$: it precipitates.
- $Q < K_{sp}$: it doesn't.
- $Q = K_{sp}$: saturated.

**Problem 5.** 100 mL of $\mathrm{Pb(NO_3)_2}$ $2.0 \times 10^{-3}$ mol/L and 100 mL of $\mathrm{NaCl}$ 0.020. $\mathrm{PbCl_2}$, $K_{sp} = 1.7 \times 10^{-5}$. After mixing, **half**: $1.0 \times 10^{-3}$ and 0.010. $Q = 10^{-3} \times 10^{-4} = 10^{-7}$. No.

**Problem 6. Which first?** Water with $\mathrm{Cl^{-}}$ 0.010 and $\mathrm{CrO_4^{2-}}$ 0.010 mol/L. You add $\mathrm{Ag^{+}}$ drop by drop. For $\mathrm{AgCl}$ you need $\frac{1.8 \times 10^{-10}}{0.010} = 1.8 \times 10^{-8}$. For $\mathrm{Ag_2CrO_4}$, $\sqrt{\frac{1.1 \times 10^{-12}}{0.010}} = 1.05 \times 10^{-5}$. First the white one. When the red starts, how much chloride is left? $\frac{1.8 \times 10^{-10}}{1.05 \times 10^{-5}} = 1.7 \times 10^{-5}$, 0.17%. The red tells you that the chloride has run out: it is **Mohr's method** for titrating it.

## How do you dissolve what doesn't dissolve?

By taking away one of its ions.

**With acid.** $\mathrm{CaCO_3 + 2\,H^{+} \rightarrow Ca^{2+} + CO_2 + H_2O}$. It works with carbonates, hydroxides, phosphates and sulfides, whose anion is a base. With $\mathrm{AgCl}$ or $\mathrm{BaSO_4}$ it doesn't. That is why a patient can drink $\mathrm{BaSO_4}$ before an X-ray, although $\mathrm{Ba^{2+}}$ is poisonous: not even the acid of the stomach dissolves it.

**With a complex.** $\mathrm{AgCl + 2\,NH_3 \rightleftharpoons Ag(NH_3)_2^{+} + Cl^{-}}$. Ammonia hides the silver.

**By oxidation.** $\mathrm{CuS}$ only gives in to hot nitric acid.

**Your teeth.** $\mathrm{Ca_5(PO_4)_3OH \rightleftharpoons 5\,Ca^{2+} + 3\,PO_4^{3-} + OH^{-}}$. Acid takes away the $\mathrm{OH^{-}}$ and the $\mathrm{PO_4^{3-}}$. Fluoride puts $\mathrm{F^{-}}$ in place of $\mathrm{OH^{-}}$ and leaves a salt that is less soluble and harder to attack.

## Your turn

**What is the solubility product?** The equilibrium constant between a sparingly soluble salt and its dissolved ions.

**Can you compare the solubility of two salts by looking only at their constants?** Only if they have the same type of formula. Otherwise you must calculate the solubility of each.

**What is the common ion effect?** A salt dissolves less in a solution that already contains one of its ions.

**How do you know if a precipitate will form?** Calculate the ion product Q with the concentrations after mixing. If it is greater than the constant, a solid falls.

**Why does acid dissolve calcium carbonate and not barium sulfate?** The carbonate ion reacts with H⁺ and disappears, which pulls the equilibrium. Sulfate hardly reacts.

## What to take away

For a sparingly soluble salt, $K_{sp}$ is the product of the concentrations of its ions, each raised to its coefficient. Write the ions as multiples of $s$: $s^2$, $4s^3$, $27s^4$. With a common ion, its concentration is known and $s$ falls a lot. To see if something precipitates, find $Q$ in the total volume. To dissolve it, take away one of the ions, with acid, a complex or a redox reaction.
