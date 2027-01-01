---
title: "The Titration Curve and the Buffer Region"
level: 5
subject: chemistry
unit: "G"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Halfway through a titration the pH of the solution is the pKa of the acid, and that single point helps you work out which acid it is."
---
What is the single most useful point on the titration curve of a weak acid? It is the point where half of the acid has been neutralized. There the pH of the solution is a number that depends on the acid alone, and you can read it straight off the curve.

## What does a titration measure?

**A titration is a quantitative analysis in which a reagent of known concentration, the titrant, is added from a burette to a solution of the analyte until the reaction between them is complete.** The volume of titrant that has been delivered is the measurement.

**The words endpoint and equivalence point are not the same, and confusing them is the most common error in the technique.** The equivalence point is the theoretical point at which the moles of titrant equal the moles of analyte, set by the stoichiometry of the reaction. The endpoint is what you actually observe, a color change or a jump on a pH meter, and a good indicator is one whose color change lands as close to the equivalence point as possible.

**The apparatus is old.** François-Antoine-Henri Descroizilles made the
first burette in 1791, Joseph Louis Gay-Lussac improved it and first
used the verb titrer for the method in 1828, the true burette came from
Étienne-Ossian Henry in 1845, and Karl Friedrich Mohr redesigned it and
wrote the first textbook on the method in 1855.

**The shape of the curve tells you which reagents you have.** A strong
acid titrated with a strong base gives a very steep jump, so nearly any
indicator will do. A weak acid with a strong base gives an equivalence
point between pH 8 and 10, so phenolphthalein is the right choice. A
weak base with a strong acid gives an acidic equivalence point, where
methyl red or methyl orange belongs. A weak acid against a weak base
gives no usable jump, and a pH meter is used instead.

## What equation reads the titration curve?

**The workhorse of the whole subject is the Henderson-Hasselbalch equation:**

$$
\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}\right)
$$

**It comes straight from the dissociation constant.** $K_a = [\mathrm{H^+}][\mathrm{A^-}]/[\mathrm{HA}]$, so $[\mathrm{H^+}] = K_a[\mathrm{HA}]/[\mathrm{A^-}]$, and taking negative logarithms gives $\text{pH} = \text{p}K_a + \log_{10}([\mathrm{A^-}]/[\mathrm{HA}])$.

**Lawrence Joseph Henderson derived the underlying relation in 1908 for
a bicarbonate buffer, Sørensen introduced the pH notation in 1909, and
Karl Albert Hasselbalch put the two together in 1916.** The equation
rests on four assumptions: the acid is monobasic, the self-ionization of
water can be ignored, the salt is fully dissociated, and the quotient of
activity coefficients is constant.

## What does acetic acid's curve show point by point?

25.00 mL of 0.100 mol/L acetic acid is titrated with 0.100 mol/L sodium hydroxide, and acetic acid has $K_a = 1.8 \times 10^{-5}$, so $\text{p}K_a = 4.74$.

**The equivalence point arrives at 25.00 mL of titrant, because the molarities match and the reaction is one to one.** Four points are worth computing: the start, the half-equivalence point, a point in the buffer region, and the equivalence point.

**At the start, the pH is that of 0.100 mol/L acetic acid, which works out at 2.88. The square-root shortcut gives 2.87, a shade lower, because the shortcut ignores the fact that the acid which dissociates is no longer there to dissociate.**

**At the half-equivalence point, 12.50 mL of titrant has been added, and
exactly half of the acid has been converted into acetate.**
$[\mathrm{A^-}] = [\mathrm{HA}]$, the logarithm is the logarithm of 1, and the pH is the
$\text{p}K_a$ itself:

$$
\text{pH} = 4.74 + \log_{10}(1) = 4.74
$$

**That is why the half-equivalence point is the most valuable moment on the curve.** It is how the $\text{p}K_a$ of an unknown acid is found in the laboratory, with no calculation at all.

**At 20.00 mL of titrant the buffer region is at work.** 2.000 mmol of
acetate has been made and 0.500 mmol of acetic acid is left, so

$$
\text{pH} = 4.74 + \log_{10}\left(\frac{2.000}{0.500}\right) = 4.74 + 0.60 = 5.34
$$

**At the equivalence point itself, all of the acid has become acetate,
and the pH is set by the hydrolysis of that ion rather than by any
acid.** The total volume is 50.00 mL and the concentration of acetate is
2.500 mmol in 50.00 mL, which is 0.0500 mol/L. The base dissociation
constant of acetate is
$K_w/K_a = 1.0 \times 10^{-14}/(1.8 \times 10^{-5}) = 5.56 \times 10^{-10}$,
so

$$
[\mathrm{OH^-}] = \sqrt{(5.56 \times 10^{-10})(0.0500)} = 5.27 \times 10^{-6}\ \text{mol/L} \qquad \text{pOH} = 5.28 \qquad \text{pH} = 8.72
$$

**8.72 sits in the pH 8 to 10 window that a weak acid with a strong base
gives at the equivalence point, and that is why phenolphthalein is the
indicator of choice.** Run the titration past the equivalence point and
the extra hydroxide takes over: at 30.00 mL the excess is 0.500 mmol in
55.00 mL, which is $9.09 \times 10^{-3}$ mol/L, so the pH is 11.96.

## What is the buffer region for?

**The flat part of the curve, where the pH changes slowly for a big change in added titrant, is the buffer region, and it runs from about $\text{p}K_a - 1$ to $\text{p}K_a + 1$, which for acetic acid is pH 3.74 to 5.74.** The reason is that the added hydroxide does not change the hydrogen ion concentration directly: it converts acid into base, and both are present in quantity, so they absorb the change.

**The quantitative measure of that is the buffer capacity, which is the
amount of strong acid or base needed per unit of pH change:**

$$
\beta = \frac{\Delta n}{\Delta \text{pH}}
$$

**The buffer capacity reaches its maximum at $\text{pH} = \text{p}K_a$,
and falls to 33% of that maximum at $\text{p}K_a \pm 1$, to about 12% at
$\text{p}K_a \pm 1.5$ and to about 4% at $\text{p}K_a \pm 2$.** That is
why you choose a buffer whose $\text{p}K_a$ is as close as possible to
the pH you want to hold.

**Life is full of this.** Blood plasma holds its pH between 7.35 and
7.45 mostly with carbonic acid and bicarbonate, whose apparent
$\text{p}K_a$ at body temperature is about 6.1. That is more than a unit
away from the blood's pH, and it still works because the lungs keep
adjusting the carbon dioxide and the kidneys keep adjusting the
bicarbonate. Below 7.35 the condition is called acidosis, and above 7.45
it is alkalosis. The same system holds the surface of the ocean near pH
8.1.

## Your turn

**A weak acid with $\text{p}K_a = 4.74$ needs 25.00 mL of base to reach
its equivalence point. At what volume is it half neutralized, and what
is the pH there?** At 12.50 mL, half of the equivalence volume, and the
pH is the $\text{p}K_a$, 4.74.

**25.00 mL of 0.100 mol/L acetic acid, with $\text{p}K_a = 4.74$, is
titrated with 0.100 mol/L sodium hydroxide. What is the pH after 22.50
mL?** 2.250 mmol of acetate against 0.250 mmol of acetic acid, so
$\text{pH} = 4.74 + \log_{10}(9.00) = 5.69$.

**Why is the pH at the equivalence point of a weak acid and a strong base above 7?** Because at that point there is no acid left, only the conjugate base, and that base hydrolyzes water to produce hydroxide ions.

**A solution holds 2.500 mmol of acetic acid, with $\text{p}K_a = 4.74$,
and 0.500 mmol of hydroxide is added. What is the pH?** That leaves
0.500 mmol of acetate and 2.000 mmol of acetic acid, so
$\text{pH} = 4.74 + \log_{10}(0.250) = 4.14$.

**Why does a weak acid titrated against a weak base need a pH meter?** Because the equivalence point is not marked by a sharp jump in pH, so there is no steep region for an indicator to pick out.

## What to take away

A titration curve is a measurement of one number that the acid itself fixes, and the half-equivalence point is where that number shows itself as the pH. Around it the mixture of acid and conjugate base holds its pH steady, which is the buffer region, and at the far end the equivalence point tells you which indicator to use and what the stoichiometry was.
