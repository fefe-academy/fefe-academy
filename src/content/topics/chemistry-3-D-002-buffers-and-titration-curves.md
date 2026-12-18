---
title: "Buffers and Titration Curves"
level: 3
subject: chemistry
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A buffer is a solution that refuses to change its pH, and the mathematics of why it works is the same mathematics as a half-neutralized acid."
---
Why does adding a pinch of acid to a beaker of blood not move the pH? That is not a metaphor: the bicarbonate system in blood holds the pH between about 7.35 and 7.45, and if it did not, the proteins in your body would start changing shape and stop working.

That is not a metaphor. The bicarbonate system in blood holds the pH
between about 7.35 and 7.45, and if it did not, the proteins in your body
would start changing shape and stop working.

## What is a buffer made of?

**A buffer solution is a solution whose pH does not change significantly on dilution or on the addition of small amounts of acid or base.**

**The recipe is a weak acid and its conjugate base, both present in comparable amounts,** and the reason that recipe works is the one the next paragraph explains.

**When some strong acid is added to an equilibrium mixture of the weak acid and its conjugate base, hydrogen ions (H⁺) are added, and the equilibrium is shifted to the left, in accordance with Le Chatelier's principle. Because of this, the hydrogen ion concentration increases by less than the amount expected for the quantity of strong acid added.**

**Similarly, if strong alkali is added to the mixture, the hydrogen ion concentration decreases, but only by a fraction of the amount expected, because the added hydroxide is consumed by the acid.**

**Most of the added hydroxide ion is consumed in the reaction** $\mathrm{HA + OH^- \rightarrow A^- + H_2O}$ **and only a little is consumed in the neutralization reaction** (which is the reaction that results in an increase in pH). **Once the acid is more than 95% deprotonated, the pH rises rapidly.**

## What is the equation that runs a buffer?

**There is a compact way to say all of that, and it was worked out in 1908 by the biophysicist Lawrence Henderson and the biochemist Albert Hasselbalch.**


$$
\text{pH} = pK_a + \log_{10}\left(\frac{[\text{Base}]}{[\text{Acid}]}\right)
$$

 **The equation relates the pH of a weak acid - weak base buffer solution to the numerical value of the acid dissociation constant, Ka, of the acid, and the ratio of the concentrations of the acid and of its conjugate base.**

**The derivation is short, and it is worth doing once because it shows what the equation is really saying.**


$$
K_a = \frac{[\mathrm{H}^+][\mathrm{A}^-]}{[\mathrm{HA}]}
$$


**Rearrange it to isolate the hydrogen ion concentration:**


$$
[\mathrm{H}^+] = K_a\frac{[\mathrm{HA}]}{[\mathrm{A}^-]}
$$

 **Take the negative logarithm of both sides, using the fact that $-\log_{10} K_a = pK_a$ and that $\log_{10}(1/x) = -\log_{10} x$:**


$$
\text{pH} = pK_a - \log_{10}\frac{[\mathrm{HA}]}{[\mathrm{A}^-]}
$$


**Inverting that last logarithm gives the familiar form:**


$$
\text{pH} = pK_a + \log_{10}\frac{[\mathrm{A}^-]}{[\mathrm{HA}]}
$$

 **There are assumptions hiding in there, and they are worth stating because they tell you when the equation will not work.** The acid is assumed to be monobasic and to dissociate simply, and the self-ionization of water is ignored, which is not strictly speaking valid with pH values close to 7. The equation can be applied to a polybasic acid only if its consecutive pK values differ by at least 3.

## How do you calculate a buffer under acid attack?

**Here is the worked example, and it is the kind of question that appears in every laboratory.**

**The buffer is 1.00 dm³ of a solution containing 0.100 mol dm⁻³ of acetic acid and 0.300 mol dm⁻³ of sodium acetate.** Its pKa is 4.756, and 0.0100 mol of HCl is added to it.

**The first step is the pH before anything is added:**


$$
\text{pH} = 4.756 + \log_{10}\left(\frac{0.300}{0.100}\right) = 4.756 + \log_{10} 3 = 4.756 + 0.477 = 5.23
$$

 **The second step is the chemistry.** The added HCl dissociates completely, and the hydrogen ions react with the acetate ions in the buffer, and the equilibrium shifts to replace them:


$$
\mathrm{A^- + H^+ \rightarrow HA}
$$


**0.0100 mol of acetate is consumed and 0.0100 mol of acetic acid
is created:**


$$
[\mathrm{A}^-] = 0.300 - 0.0100 = 0.290\ \text{mol dm}^{-3}
$$



$$
[\mathrm{HA}] = 0.100 + 0.0100 = 0.110\ \text{mol dm}^{-3}
$$


**The third step is the new pH:**


$$
\text{pH} = 4.756 + \log_{10}\left(\frac{0.290}{0.110}\right) = 4.756 + \log_{10} 2.636 = 4.756 + 0.421 = 5.18
$$

 **Now look at what has happened: 0.0100 mol of strong acid was added to a whole liter, and the pH moved by five hundredths of a unit.** Without the buffer, 0.0100 mol of HCl in 1.00 dm³ would have driven the pH to 2.00. **The buffer has given up five hundredths of a pH unit instead of two units.**

**There is a beautiful special case hidden in that equation.** When the acid and the base are present in equal amounts, the log term is zero and the pH equals the pKa exactly. **That is the half-neutralization point of a titration, which is why the pH at half the volume of titrant equals the pKa.**

## How much can a buffer take?

**The buffer capacity (β) is a measure of the amount (number of moles or gram-equivalents) of strong acid or strong base needed to change the pH of one liter of a buffer by one unit.**


$$
\beta = \frac{\Delta n}{\Delta pH}
$$

 **The expression that comes out of the full treatment, with $T_{HA}$ the total concentration of added acid, is:**

$$\beta = 2.303\left([\mathrm{H}^+] + \frac{T_{HA}K_a[\mathrm{H}^+]}{(K_a + [\mathrm{H}^+])^2} + \frac{K_w}{[\mathrm{H}^+]}\right)$$

**That equation shows three regions of raised buffer capacity, and the middle one is the one you want,** because in the central region the second term dominates:

**Buffer capacity rises to a local maximum at pH = pKa**, and the buffer is at its most effective over the range pH ≈ pKa ± 1, which is the region where the undissociated acid and its conjugate base are present in comparable amounts.

**In nature the bicarbonate buffering system serves to regulate the pH of blood, and bicarbonate also acts as a buffer in the ocean.**

## How do titration curves help choose an indicator?

**A titration curve is the pH plotted against the volume of titrant added, and it is the shape of that curve that tells you what is going on.**

**The shape tells you which indicator to use.** For a strong acid and a strong base, the curve will be relatively smooth and very steep near the equivalence point, and a small change in titrant volume near the equivalence point results in a large pH change, and many indicators would be appropriate.

**If one reagent is a weak acid or base and the other is a strong acid or base, the titration curve is irregular and the pH shifts less with small additions of titrant near the equivalence point.** The equivalence point of a weak acid titrated with a strong base occurs between pH 8 and 10, indicating the solution is basic at the equivalence point, and phenolphthalein would be appropriate. Weak bases with strong acids are similarly behaved, with methyl orange and bromothymol blue most appropriate.

**Titrations between a weak acid and a weak base have titration curves which are very irregular. Because of this, no definite indicator may be appropriate, and a pH meter is often used to monitor the reaction.**

**Here is the worked calculation for the equivalence point of a weak acid with a strong base,** because that is the case where the pH at the equivalence point is not 7.

**Take 25.0 cm³ of 0.100 mol dm⁻³ acetic acid, titrated with 0.100 mol dm⁻³ sodium hydroxide.** At the equivalence point the acetate ion is the only thing left in solution, and its concentration is:


$$
[\mathrm{CH_3COO^-}] = \frac{0.100 \times 25.0}{50.0} = 0.0500\ \text{mol dm}^{-3}
$$


**The acetate ion is now a weak base, with:**


$$
K_b = \frac{K_w}{K_a} = \frac{1.0\times10^{-14}}{10^{-4.756}} = 5.70\times10^{-10}
$$



$$
[OH^-] \approx \sqrt{K_b \times c} = \sqrt{5.70\times10^{-10} \times 0.0500} = 5.34\times10^{-6}
$$



$$
\text{pOH} = 5.27 \qquad \Rightarrow \qquad \text{pH} = 8.73
$$

**8.73 sits squarely in the phenolphthalein range of 8.2 to 10.0, and not in the methyl orange range of 3.1 to 4.4,** which is what makes the choice of indicator the practical point of the whole calculation.

## Your turn

**Why does a buffer work when you add acid to it?** The added hydrogen ions are consumed by the conjugate base, shifting the equilibrium to replace them, so the free hydrogen ion concentration barely moves.

**A buffer contains equal amounts of a weak acid and its conjugate base. What is its pH?** Equal amounts means the log term is zero, so the pH equals the pKa of the acid.

**0.0500 mol of HCl is added to 1.00 dm³ of a buffer containing 0.200 mol dm⁻³ of acetic acid and 0.200 mol dm⁻³ of acetate.** The acetate drops to 0.150 mol dm⁻³ and the acid rises to 0.250 mol dm⁻³, so pH = 4.756 + log(0.150/0.250) = 4.54.

**What is the pH at the equivalence point of 25.0 cm³ of 0.100 mol
dm⁻³ acetic acid with 0.100 mol dm⁻³ sodium hydroxide?** 8.73, because
the acetate at 0.0500 mol dm⁻³ hydrolyzes to give [OH⁻] = 5.34×10⁻⁶.

**Why is a pH meter better than an indicator for a weak acid titrated with a weak base?** Because the curve is irregular and no indicator changes over a sharp enough pH range to mark the equivalence point.

## What to take away

A buffer is a weak acid and its conjugate base in comparable amounts, and it works because added acid or base is consumed by the equilibrium rather than changing the free hydrogen ion concentration. The Henderson–Hasselbalch equation puts a number on that, and its special case, equal amounts of acid and base, gives pH = pKa exactly, which is why the half-neutralization point of a titration measures the pKa.