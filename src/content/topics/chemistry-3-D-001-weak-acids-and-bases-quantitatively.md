---
title: "Weak Acids and Bases, Quantitatively"
level: 3
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "A weak acid is not a vague thing. It has a number attached to it, and that number decides every pH you will ever calculate."
---
Why can two solutions have the same concentration of acid and differ in pH by almost two whole units? The difference is not a matter of concentration or taste: it is a single number per compound.

The difference is not a matter of concentration or taste. It is a
single number per compound, and once you have it every calculation
becomes arithmetic.

## Which two numbers do you need?

**There are two equilibrium constants, and they are tied together.**

**An acid dissociation constant (also known as acidity constant, or
acid-ionization constant) is a quantitative measure of the strength of an
acid in solution. It is the equilibrium constant for a chemical reaction:**


$$
\mathrm{HA \rightleftharpoons A^- + H^+}
$$


**It is defined by:**


$$
K_a = \frac{[\mathrm{A}^-][\mathrm{H}^+]}{[\mathrm{HA}]}
$$


**The logarithmic form is the one that gets tabulated**, because acid
strengths span an enormous range:


$$
pK_a = -\log_{10} K_a = -\log_{10}\frac{[\mathrm{A}^-][\mathrm{H}^+]}{[\mathrm{HA}]}
$$


**For a base, the constant is written in terms of the reaction with
water, and it is a slightly different animal.** A base takes a proton from
water, so the base dissociation constant is:


$$
K_b = \frac{[\mathrm{BH}^+][\mathrm{OH}^-]}{[\mathrm{B}]}
$$


**The two constants are joined by the self-ionization of water:**


$$
K_a K_b = K_w = 1.0\times10^{-14}
$$

**This is the most useful single relationship in acid-base chemistry.** It means you only need one number for a conjugate acid-base pair, and it means a very weak acid has a very strong conjugate base.


$$
pK_a + pK_b = pK_w = 14.00
$$


## How do you work through the ammonia calculation?

**Here is a worked example of a weak base, and the point of it is that
the base constant is not given, it is derived.**

**Take ammonia, whose conjugate acid, the ammonium ion, has a pKa of
9.245.**

$$
K_a(\mathrm{NH_4^+}) = 10^{-9.245} = 5.69\times10^{-10}
$$


**Therefore:**


$$
K_b(\mathrm{NH_3}) = \frac{K_w}{K_a} = \frac{1.0\times10^{-14}}{5.69\times10^{-10}} = 1.76\times10^{-5}
$$


**Now the calculation of the pH of 0.100 mol dm⁻³ ammonia.** Let x be
the concentration of hydroxide ions formed:


$$
\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + OH^-}
$$



$$
[OH^-] = x, \qquad [NH_4^+] = x, \qquad [NH_3] = 0.100 - x
$$



$$
K_b = \frac{x \times x}{0.100 - x} = 1.76\times10^{-5}
$$


**The quadratic is:**


$$
x^2 + 1.76\times10^{-5}x - 1.76\times10^{-6} = 0
$$


**The positive root is x = 1.317×10⁻³ mol dm⁻³**, so:


$$
\text{pOH} = -\log_{10}(1.317\times10^{-3}) = 2.88 \qquad \Rightarrow \qquad \text{pH} = 14.00 - 2.88 = 11.12
$$


**The shortcut gives the same answer**, because the approximation holds
when the dissociation is under about 5%:


$$
x \approx \sqrt{K_b \times c} = \sqrt{1.76\times10^{-5} \times 0.100} = 1.33\times10^{-3}
$$

**The comparison with the acid case is the one worth keeping.** A 0.100 mol dm⁻³ solution of a weak acid with Ka = 1.76 × 10⁻⁵ has a pH of 2.88, while a 0.100 mol dm⁻³ solution of the weak base ammonia with Kb = 1.76 × 10⁻⁵ has a pH of 11.12, and the two are mirror images because the products of water dissociation differ by exactly the factor of ten.

## What is the pKa table actually telling you?

**Once you have a table of pKa values, you can answer a huge range of
questions without any calculation at all, and that is the point of having
the table.**

Here are some measured pKa values in water:

| Acid | pKa |
|---|---|
| Hydrofluoric acid | 3.17 |
| Formic acid | 3.751 |
| Acetic acid | 4.756 |
| Benzoic acid | 4.204 |
| Lactic acid | 3.86 |
| Propionic acid | 4.87 |
| Butyric acid | 4.82 |
| Hydrocyanic acid | 9.21 |
| Phenol | 9.99 |
| Boric acid | 9.237 |
| Cresol | 10.29 |

**Reading across that table, several things fall out immediately.**

**The pKa of the conjugate acids of bases is on the same kind of
table**, and it is worth having it too:

| Base | pKa of conjugate acid |
|---|---|
| Pyridine | 5.2 |
| Aniline | 4.6 |
| Ammonia | 9.245 |
| Methylamine | 10.645 |
| Triethylamine | 10.72 |
| Pyrrolidine | 11.4 |

**You can see at a glance that methylamine is a much stronger base
than ammonia**, because its conjugate acid has a much higher pKa, and
therefore its Kb is much larger.

**What determines the pKa is structure, and the structure of the molecule is what determines its pKa,** so a table of pKa values is really a table of molecular structures.

**The rules that connect structure to pKa are worth knowing in outline, because they let you predict a pKa you have never looked up.** Linus Pauling proposed two rules: one for successive pKa of polyprotic acids, and one to estimate the pKa of oxyacids from the number of O and −OH groups. Other structural factors include inductive effects, mesomeric effects, and hydrogen bonding.

**There is a striking example of how oxidation state changes things, and it comes from the oxyacids of chlorine.** The effect is much larger than could be explained by the negative charge being shared among a larger number of oxygen atoms, which would lead to a difference in pKa of log10(1/4) = −0.6 between hypochlorous acid and perchloric acid. As the oxidation state of the central chlorine atom increases, more electron density is drawn from the oxygen atoms onto the chlorine, diminishing the partial negative charge of individual oxygen atoms, and the positive partial charge on the hydrogen increases. This explains the observed increased acidity with an increasing oxidation state.

## Why do three-proton polyprotic acids give three answers?

**A polyprotic acid has more than one ionizable hydrogen, and each one
has its own dissociation constant and its own pKa.**

Phosphoric acid has three ionizable hydrogen atoms whose pKa values are
roughly 2, 7 and 12. The values from the measurements are 2.148, 7.20
and 12.35.

**Here is the worked calculation for the first dissociation of 0.100
mol dm⁻³ phosphoric acid.** With Ka1 = 10⁻²·¹⁴⁸ = 7.09×10⁻³:


$$
K_{a1} = \frac{x^2}{0.100 - x} = 7.09\times10^{-3}
$$


**The positive root is x = 0.02335 mol dm⁻³**, so:


$$
\text{pH} = -\log_{10}(0.02335) = 1.63
$$

**The second dissociation contributes almost nothing to the hydrogen ion concentration,** because the second dissociation constant is nearly four thousand times smaller than the first, and the hydrogen ions already produced suppress it further. The third is smaller still, at a pKa of 12.32, so it makes no measurable difference to the pH of a phosphoric acid solution at any ordinary concentration.

**The difference between the successive pKa values is what makes a polyprotic acid easy to titrate**, because there is a pH region where one proton is being removed and the others are not. **The Henderson–Hasselbalch equation can be applied to a polybasic acid only if its consecutive pK values differ by at least 3.** Phosphoric acid is such an acid, with gaps of 5.05 and 5.15.

## Your turn

**What is the pKb of an acid whose pKa is 9.245?** 14.00 − 9.245 =
4.755, and Kb = 10⁻⁴·⁷⁵⁵ = 1.76×10⁻⁵.

**A weak acid has Ka = 1.0×10⁻⁶. What is its pKa?** 6.00.

**Why is methylamine a stronger base than ammonia?** Because its
conjugate acid has a higher pKa, 10.645 against 9.245, and a higher pKa
for the conjugate acid means a larger Kb for the base itself.

**0.100 mol dm⁻³ of a weak base with Kb = 1.0×10⁻⁵ gives a pH of
what?** [OH⁻] ≈ √(1.0×10⁻⁵ × 0.100) = 1.0×10⁻³, so pOH = 3.00 and
pH = 11.00.

**A diprotic acid has pKa values of 3.00 and 8.00. Why can you treat
the first dissociation on its own?** Because the second dissociation is
suppressed by the hydrogen ions the first one produced, and the gap of 5
units is large enough for that to hold.

## What to take away

Acid strength is a number, Ka, and its logarithmic form pKa is what gets
tabulated. A base's strength is not independent at all: Ka and Kb are
linked by KaKb = Kw, so pKa + pKb = 14.00. Polyprotic acids have one pKa
per ionizable proton, each successive dissociation is suppressed by the
common ion effect, and you can normally treat them one at a time. The
structure of the molecule, through inductive and mesomeric effects and
through oxidation state, is what sets the pKa in the first place.
