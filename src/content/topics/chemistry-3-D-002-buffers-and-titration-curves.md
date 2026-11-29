---
title: "Buffers and Titration Curves"
level: 3
subject: chemistry
unit: "D"
order: 2
status: "available"
video: null
duration: null
cover: "A buffer is a solution that refuses to change its pH, and the mathematics of why it works is the same mathematics as an acid being neutralized halfway."
---
Add a pinch of acid to a beaker of blood and the pH does not move.

And that is not a metaphor. The bicarbonate system in blood holds the pH
between about 7.35 and 7.45, and if it did not, the proteins in your body
would start changing shape and stop working.

## What a buffer is made of

**A buffer solution is a solution whose pH does not change significantly on
dilution or if a small amount of strong acid or base is added to it at
constant temperature. Buffer capacity is used to measure the resistance to
pH change of a buffer solution.**

**And the recipe is a weak acid and its conjugate base, both present in
comparable amounts.** And the way it works is worth following, because
it is the same argument in both directions.

**And when some strong acid is added to an equilibrium mixture of the weak
acid and its conjugate base, hydrogen ions (H⁺) are added, and the
equilibrium is shifted to the left, in accordance with Le Chatelier's
principle. Because of this, the hydrogen ion concentration increases by
less than the amount expected for the quantity of strong acid added.**

**And similarly, if strong alkali is added to the mixture, the hydrogen
ion concentration decreases by less than the amount expected for the
quantity of alkali added.**

**And most of the added hydroxide ion is consumed in the reaction**
$\mathrm{HA + OH^- \rightarrow A^- + H_2O}$ **and only a little is
consumed in the neutralization reaction** (which is the reaction that
results in an increase in pH). **And once the acid is more than 95%
deprotonated, the pH rises rapidly** because most of the added alkali is
consumed in the neutralization reaction.

## The equation that runs a buffer

**And there is a compact way to say all of that, and it was worked out in
1908 by the biological chemist Lawrence Joseph Henderson and re-expressed
in logarithmic form in 1909 by the physiologist Karl Albert Hasselbalch,
after Sørensen had introduced the pH notation.**


$$
\text{pH} = pK_a + \log_{10}\left(\frac{[\text{Base}]}{[\text{Acid}]}\right)
$$


**And the equation relates the pH of a weak acid - weak base buffer
solution to the numerical value of the acid dissociation constant, Ka, of
the acid, and the ratio of the concentrations of the acid and of its
conjugate base.**

**And the derivation is short, and it is worth doing once because it shows
what the equation is really saying.** Start from Ka itself:


$$
K_a = \frac{[\mathrm{H}^+][\mathrm{A}^-]}{[\mathrm{HA}]}
$$


**And rearrange it to isolate the hydrogen ion concentration:**


$$
[\mathrm{H}^+] = K_a\frac{[\mathrm{HA}]}{[\mathrm{A}^-]}
$$


**And take the negative logarithm of both sides, using the fact that
$-\log_{10} K_a = pK_a$ and $-\log_{10}[\mathrm{H}^+] = pH$:**


$$
\text{pH} = pK_a - \log_{10}\frac{[\mathrm{HA}]}{[\mathrm{A}^-]}
$$


**And inverting that last logarithm gives the familiar form:**


$$
\text{pH} = pK_a + \log_{10}\frac{[\mathrm{A}^-]}{[\mathrm{HA}]}
$$


**And there are assumptions hiding in there, and they are worth stating
because they tell you when the equation will not work.** The acid is
assumed to be monobasic and to dissociate simply, and the self-ionization
of water is ignored, which is not strictly speaking valid with pH values
close to 7, half the value of pKw. And the equation can be applied to a
polybasic acid only if its consecutive pK values differ by at least 3.

## Worked calculation: a buffer under attack

**And here is the worked example, and it is the kind of question that
appears in every laboratory course in the world.**

**And the buffer is 1.00 dm³ of a solution containing 0.100 mol dm⁻³ of
acetic acid and 0.300 mol dm⁻³ of sodium acetate, and you are going to
add 0.0100 mol of solid hydrochloric acid to it.**

**And the first step is the pH before anything is added:**


$$
\text{pH} = 4.756 + \log_{10}\left(\frac{0.300}{0.100}\right) = 4.756 + \log_{10} 3 = 4.756 + 0.477 = 5.23
$$


**And the second step is the chemistry.** The added HCl dissociates
completely, and the hydrogen ions it brings attack the acetate:


$$
\mathrm{A^- + H^+ \rightarrow HA}
$$


**And so 0.0100 mol of acetate is consumed and 0.0100 mol of acetic acid
is created:**


$$
[\mathrm{A}^-] = 0.300 - 0.0100 = 0.290\ \text{mol dm}^{-3}
$$



$$
[\mathrm{HA}] = 0.100 + 0.0100 = 0.110\ \text{mol dm}^{-3}
$$


**And the third step is the new pH:**


$$
\text{pH} = 4.756 + \log_{10}\left(\frac{0.290}{0.110}\right) = 4.756 + \log_{10} 2.636 = 4.756 + 0.421 = 5.18
$$


**And now look at what has happened: 0.0100 mol of strong acid was added
to a whole liter, and the pH moved by five hundredths of a unit.** Without
the buffer, 0.0100 mol of HCl in 1.00 dm³ would have driven the pH to 2.00.
**The buffer has absorbed the acid and given up five hundredths of a pH
unit instead of two units.**

**And there is a beautiful special case hidden in that equation.** When
the acid and the base are present in equal amounts, the log term is zero
and the pH equals the pKa exactly. **And that is the half-neutralization
point of a titration, which is why the pH at half the volume of titrant
equals the pKa, and it is the easiest way to measure the pKa of an
unknown acid.**

## Buffer capacity: how much can it take

**And the buffer capacity is the quantitative version of "how much acid can
this thing swallow", and it was introduced by the Dutch-American
biochemist Donald Dexter Van Slyke in 1922.**

**The buffer capacity (β) is a measure of the amount (number of moles or
gram-equivalents, Δn) of a strong acid or base added to a given volume (V)
of solution required to change its pH by a given amount (ΔpH).**


$$
\beta = \frac{\Delta n}{\Delta pH}
$$


**And when the volume is included, the buffer capacity can be defined in
terms of concentration changes:**


$$
\beta = \frac{1}{V}\cdot\frac{\Delta n}{\Delta pH}
$$


**And the expression that comes out of the full treatment, with $T_{HA}$
the total concentration of added acid, is:**


$$
\beta = 2.303\left([\mathrm{H}^+] + \frac{T_{HA}K_a[\mathrm{H}^+]}{(K_a + [\mathrm{H}^+])^2} + \frac{K_w}{[\mathrm{H}^+]}\right)
$$


**And that equation shows that there are three regions of raised buffer
capacity, and the middle one is the one you want.** In the central region
of the curve the second term is dominant:


$$
\beta \approx 2.303\frac{T_{HA}K_a[\mathrm{H}^+]}{(K_a + [\mathrm{H}^+])^2}
$$


**And buffer capacity rises to a local maximum at pH = pKa**, and the
buffer is at its most effective over the range pH ≈ pKa ± 1, which is the
region where the undissociated acid and its conjugate base are present in
comparable amounts.

**And in nature the bicarbonate buffering system serves to regulate the pH
of blood, and bicarbonate also acts as a buffer in the ocean.**

## Titration curves and choosing an indicator

**And a titration curve is the pH plotted against the volume of titrant
added, and it is the clearest picture of what a titration is doing.**

**And the shape tells you which indicator to use.** For a strong acid and
a strong base, the curve will be relatively smooth and very steep near the
equivalence point, and because of this, a small change in titrant volume
near the equivalence point results in a large pH change, and many
indicators would be appropriate (for instance litmus, phenolphthalein or
bromothymol blue).

**And if one reagent is a weak acid or base and the other is a strong
acid or base, the titration curve is irregular and the pH shifts less with
small additions of titrant near the equivalence point.** The equivalence
point of a weak acid titrated with a strong base occurs between pH 8 and
10, indicating the solution is basic at the equivalence point, and an
indicator such as phenolphthalein would be appropriate. Titration curves
corresponding to weak bases and strong acids are similarly behaved, with
the solution being acidic at the equivalence point and indicators such as
methyl orange and bromothymol blue being most appropriate.

**And titrations between a weak acid and a weak base have titration curves
which are very irregular. Because of this, no definite indicator may be
appropriate, and a pH meter is often used to monitor the reaction.**

**And here is the worked calculation for the equivalence point of a weak
acid with a strong base, because it is the case where the pH at
equivalence is not 7 and the indicator choice depends on it.**

**And take 25.0 cm³ of 0.100 mol dm⁻³ acetic acid, titrated with 0.100
mol dm⁻³ sodium hydroxide.** The equivalence point is at 25.0 cm³ of
titrant, and at that point every molecule of acid has been converted to
acetate. The total volume is 50.0 cm³, so:


$$
[\mathrm{CH_3COO^-}] = \frac{0.100 \times 25.0}{50.0} = 0.0500\ \text{mol dm}^{-3}
$$


**And the acetate ion is now a weak base, with:**


$$
K_b = \frac{K_w}{K_a} = \frac{1.0\times10^{-14}}{10^{-4.756}} = 5.70\times10^{-10}
$$



$$
[OH^-] \approx \sqrt{K_b \times c} = \sqrt{5.70\times10^{-10} \times 0.0500} = 5.34\times10^{-6}
$$



$$
\text{pOH} = 5.27 \qquad \Rightarrow \qquad \text{pH} = 8.73
$$


**And 8.73 sits squarely in the phenolphthalein range of 8.2 to 10.0, and
not in the methyl orange range of 3.1 to 4.4.** That is why you use
phenolphthalein for this titration and not the other one.

## Your turn

**A: why does a buffer work when you add acid to it?** The added hydrogen
ions are consumed by converting the conjugate base back into the weak
acid, so the equilibrium shifts and the free hydrogen ion concentration
barely moves.

**A: a buffer contains equal amounts of a weak acid and its conjugate
base. What is its pH?** Exactly the pKa of the acid, because the
concentration ratio is 1 and its logarithm is zero.

**A: 0.0500 mol of HCl is added to 1.00 dm³ of a buffer containing 0.200
mol dm⁻³ of acid and 0.200 mol dm⁻³ of its sodium salt, with pKa 4.76.
What is the new pH?** The salt drops to 0.150 and the acid rises to 0.250,
so pH = 4.76 + log(0.150/0.250) = 4.76 − 0.222 = 4.54.

**A: what is the pH at the equivalence point of 25.0 cm³ of 0.100 mol
dm⁻³ acetic acid with 0.100 mol dm⁻³ sodium hydroxide?** 8.73, because
the acetate at 0.0500 mol dm⁻³ hydrolyzes to give [OH⁻] = 5.34×10⁻⁶.

**A: why is a pH meter better than an indicator for a weak acid titrated
with a weak base?** Because the curve is very irregular and there is no
sharp pH jump for an indicator to detect.

## What to take away

A buffer is a weak acid and its conjugate base in comparable amounts, and
it works because added acid or base is consumed by the equilibrium rather
than changing the free hydrogen ion concentration. The Henderson–Hasselbalch
equation puts a number on that, and its special case, equal amounts of
acid and base, gives pH = pKa exactly, which is why the half-neutralization
point of a titration measures the pKa. Buffer capacity quantifies how much
the buffer can absorb, and it peaks at pH = pKa. And the shape of the
titration curve, which is steep for strong against strong and irregular for
weak against weak, is what decides which indicator you can use.
