---
title: "The Titration Curve and the Buffer Region"
level: 5
subject: chemistry
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Halfway through a titration the pH of the solution is the pKa of the acid, and that single point tells you what the acid is."
---
A titration curve is the portrait of a weak acid, and the single most useful thing on it is the point where half of the acid has been neutralized. At that point the pH of the solution is a number that depends on the acid alone, and you can read it straight off the curve.

## What a titration measures

**And a titration is a quantitative analysis in which a reagent of known concentration, the titrant, is added from a burette to a solution of the analyte until the reaction between them is complete.** And the volume of titrant that has been delivered is the measurement.

**And the words endpoint and equivalence point are not the same, and confusing them is the most common error in the technique.** And the equivalence point is the theoretical point at which the moles of titrant equal the moles of analyte, set by the stoichiometry of the reaction. And the endpoint is what you actually observe, a color change or a jump on a pH meter, and a good indicator is one whose color change lands as close to the equivalence point as possible.

**And the apparatus is old.** And François-Antoine-Henri Descroizilles made the first burette in 1791, Joseph Louis Gay-Lussac improved it and coined the word titrer in 1828, the true burette came from Étienne-Ossian Henry in 1845, and Karl Friedrich Mohr redesigned it and wrote the first textbook on the method in 1855.

**And the shape of the curve tells you which reagents you have.** And a strong acid titrated with a strong base gives a very steep jump, so nearly any indicator will do. And a weak acid with a strong base gives an equivalence point between pH 8 and 10, so phenolphthalein is the right choice. And a weak base with a strong acid gives an acidic equivalence point, where methyl orange or bromothymol blue belong. And a weak acid against a weak base gives no usable jump, and a pH meter is used instead.

## The equation that reads the curve

**And the workhorse of the whole subject is the Henderson-Hasselbalch equation:**

$$
\text{pH} = \text{p}K_a + \log_{10}\left(\frac{[A^-]}{[HA]}\right)
$$

**And it comes straight from the dissociation constant.** And $K_a = [H^+][A^-]/[HA]$, so $[H^+] = K_a[HA]/[A^-]$, and taking negative logarithms gives $\text{pH} = \text{p}K_a + \log_{10}([A^-]/[HA])$.

**And Lawrence Joseph Henderson derived the underlying relation in 1908 for a bicarbonate buffer, Sørensen introduced the pH notation in 1909, and Karl Albert Hasselbalch put the two together.** And the equation rests on four assumptions: the acid is monobasic, the self-ionization of water can be ignored, the salt is fully dissociated, and the quotient of activity coefficients is constant.

## The curve of acetic acid, point by point

**And here is a titration to work through in full.** And 25.00 mL of 0.100 mol/L acetic acid is titrated with 0.100 mol/L sodium hydroxide, and acetic acid has $K_a = 1.8 \times 10^{-5}$, so $\text{p}K_a = 4.74$.

**And the equivalence point arrives at 25.00 mL of titrant, because the molarities match and the reaction is one to one.** And four points are worth computing: the start, the half-equivalence point, a point in the buffer region, and the equivalence point.

**And at the start, the pH is that of 0.100 mol/L acetic acid, which works out at 2.88. And the square-root shortcut gives 2.87, a shade lower, because the shortcut ignores the fact that the acid which dissociates is no longer there to dissociate.**

**And at the half-equivalence point, 12.50 mL of titrant has been added, and exactly half of the acid has been converted into ethanoate.** And so $[A^-] = [HA]$, the logarithm is the logarithm of 1, and the pH is the $\text{p}K_a$ itself:

$$
\text{pH} = 4.74 + \log_{10}(1) = 4.74
$$

**And that is why the half-equivalence point is the most valuable moment on the curve.** And it is how the $\text{p}K_a$ of an unknown acid is found in the laboratory, with no calculation at all.

**And at 20.00 mL of titrant the buffer region is at work.** And 2.000 mmol of ethanoate has been made and 0.500 mmol of acetic acid is left, so

$$
\text{pH} = 4.74 + \log_{10}\left(\frac{2.000}{0.500}\right) = 4.74 + 0.60 = 5.34
$$

**And at the equivalence point itself, all of the acid has become ethanoate, and the pH is set by the hydrolysis of that ion rather than by any acid.** And the total volume is 50.00 mL and the concentration of ethanoate is 2.500 mmol in 50.00 mL, which is 0.0500 mol/L. And the base dissociation constant of ethanoate is $K_w/K_a = 1.0 \times 10^{-14}/1.8 \times 10^{-5} = 5.56 \times 10^{-10}$, so

$$
[OH^-] = \sqrt{(5.56 \times 10^{-10})(0.0500)} = 5.27 \times 10^{-6}\ \text{mol/L} \qquad \text{pOH} = 5.28 \qquad \text{pH} = 8.72
$$

**And 8.72 sits in the pH 8 to 10 window that a weak acid with a strong base gives at the equivalence point, and that is why phenolphthalein is the indicator of choice.** And run the titration past the equivalence point and the curve turns sharply alkaline again: at 30.00 mL the excess hydroxide is 0.500 mmol in 55.00 mL, which is $9.09 \times 10^{-3}$ mol/L, so the pH is 11.96.

## The buffer region and what it is for

**And the flat part of the curve, where the pH changes slowly for a big change in added titrant, is the buffer region, and it runs from about $\text{p}K_a - 1$ to $\text{p}K_a + 1$, which for acetic acid is pH 3.74 to 5.74.** And the reason is that the added hydroxide does not change the hydrogen ion concentration directly: it converts acid into base, and both are present in quantity, so they absorb the change.

**And the quantitative measure of that is the buffer capacity, which is the amount of strong acid or base needed to shift the pH by one unit:**

$$
\beta = \frac{\Delta n}{\Delta \text{pH}}
$$

**And the buffer capacity reaches its maximum at $\text{pH} = \text{p}K_a$, and falls to 33% of that maximum at $\text{p}K_a \pm 1$, to 10% at $\text{p}K_a \pm 1.5$ and to 1% at $\text{p}K_a \pm 2$.** And that is why you choose a buffer whose $\text{p}K_a$ is as close as possible to the pH you want to hold.

**And life is full of this.** And blood plasma holds its pH between 7.35 and 7.45 with a carbonate buffer in which the $\text{p}K_a$ of carbonic acid is 6.35, and the ocean holds pH 8.1 to 8.3 with the same system. And outside that narrow band acidosis and alkalosis develop quickly.

## Your turn

**At what volume of titrant does the half-equivalence point occur, and what is the pH there?** At 12.50 mL, half of the 25.00 mL equivalence volume, and the pH is the $\text{p}K_a = 4.74$.

**What is the pH at 22.50 mL of titrant?** 2.250 mmol of ethanoate against 0.250 mmol of acetic acid, so $\text{pH} = 4.74 + \log_{10}(9) = 5.70$.

**Why is the pH at the equivalence point of a weak acid and a strong base above 7?** Because at that point there is no acid left, only the conjugate base, and that base hydrolyzes water to produce hydroxide ions.

**What is the pH of the solution at the point where 0.500 mmol of hydroxide has been added to the titration above?** 0.500 mmol of ethanoate and 2.000 mmol of acetic acid, so $\text{pH} = 4.74 + \log_{10}(0.250) = 4.14$.

**Why does a weak acid titrated against a weak base need a pH meter?** Because the equivalence point is not marked by a sharp jump in pH, so there is no steep region for an indicator to pick out.

## What to take away

A titration curve is a measurement of one number that the acid itself fixes, and the half-equivalence point is where that number shows itself as the pH. Around it the mixture of acid and conjugate base holds its pH steady, which is the buffer region, and at the far end the equivalence point tells you which indicator to use and what the stoichiometry was.
