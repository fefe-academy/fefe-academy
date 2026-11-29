---
title: "Weak Acids and Bases, Quantitatively"
level: 3
subject: chemistry
unit: "D"
order: 1
status: "available"
video: null
duration: null
cover: "A weak acid is not a vague thing. It has a number attached to it, and that number decides every pH you will ever calculate."
---
Two solutions can have the same concentration of acid and differ in pH by
almost two whole units.

And the difference is not a matter of concentration or taste. It is a
single number per compound, and once you have it every calculation
becomes arithmetic.

## The two numbers you need

**And there are two equilibrium constants, and they are tied together.**

**An acid dissociation constant (also known as acidity constant, or
acid-ionization constant) is a quantitative measure of the strength of an
acid in solution. It is the equilibrium constant for a chemical reaction:**


$$
\mathrm{HA \rightleftharpoons A^- + H^+}
$$


**And it is defined by:**


$$
K_a = \frac{[\mathrm{A}^-][\mathrm{H}^+]}{[\mathrm{HA}]}
$$


**And the logarithmic form is the one that gets tabulated**, because acid
strengths span an enormous range:


$$
pK_a = -\log_{10} K_a = -\log_{10}\frac{[\mathrm{A}^-][\mathrm{H}^+]}{[\mathrm{HA}]}
$$


**And for a base, the constant is written in terms of the reaction with
water, and it is a slightly different animal.** A base takes a proton from
water, so the base dissociation constant is:


$$
K_b = \frac{[\mathrm{BH}^+][\mathrm{OH}^-]}{[\mathrm{B}]}
$$


**And the two constants are joined by the self-ionization of water:**


$$
K_a K_b = K_w = 1.0\times10^{-14}
$$


**And this is the most useful single relationship in acid-base
chemistry.** It means that the strength of a base is not an independent
quantity at all, but is fixed the moment you know the strength of its
conjugate acid. A base with a large Kb has a conjugate acid with a small
Ka, and vice versa, and the pKas add to the pKw:


$$
pK_a + pK_b = pK_w = 14.00
$$


## Worked calculation: ammonia

**And here is a worked example of a weak base, and the point of it is that
the base constant is not given, it is derived.**

**And take ammonia, whose conjugate acid, the ammonium ion, has a pKa of
9.245.** So:


$$
K_a(\mathrm{NH_4^+}) = 10^{-9.245} = 5.69\times10^{-10}
$$


**And therefore:**


$$
K_b(\mathrm{NH_3}) = \frac{K_w}{K_a} = \frac{1.0\times10^{-14}}{5.69\times10^{-10}} = 1.76\times10^{-5}
$$


**And now the calculation of the pH of 0.100 mol dm⁻³ ammonia.** Let x be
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


**And the quadratic is:**


$$
x^2 + 1.76\times10^{-5}x - 1.76\times10^{-6} = 0
$$


**And the positive root is x = 1.317×10⁻³ mol dm⁻³**, so:


$$
\text{pOH} = -\log_{10}(1.317\times10^{-3}) = 2.88 \qquad \Rightarrow \qquad \text{pH} = 14.00 - 2.88 = 11.12
$$


**And the shortcut gives the same answer**, because the approximation holds
when the dissociation is under about 5%:


$$
x \approx \sqrt{K_b \times c} = \sqrt{1.76\times10^{-5} \times 0.100} = 1.33\times10^{-3}
$$


**And the comparison with the acid case is the one worth keeping.** A 0.100
mol dm⁻³ solution of hydrochloric acid has a pH of 1.00, and a 0.100
mol dm⁻³ solution of ammonia has a pH of 11.12. **Ammonia is the
mirror image of the weak acid: it is a weak base in a solution that is
still nearly neutral in the concentration sense, and it manages that
because only about 1.3% of it reacts with water.**

## What the pKa table is actually telling you

**And once you have a table of pKa values, you can answer a huge range of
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

**And reading across that table, several things fall out immediately.**

**And the pKa of the conjugate acids of bases is on the same kind of
table**, and it is worth having it too:

| Base | pKa of conjugate acid |
|---|---|
| Pyridine | 5.2 |
| Aniline | 4.6 |
| Ammonia | 9.245 |
| Methylamine | 10.645 |
| Triethylamine | 10.72 |
| Pyrrolidine | 11.4 |

**And so you can see at a glance that methylamine is a much stronger base
than ammonia**, because its conjugate acid has a much higher pKa, and
therefore its Kb is much larger.

**And what determines the pKa is structure, and the structure of the
molecule is what you have to look at.** The pKa value of an acid
dissociation constant is directly proportional to the standard Gibbs free
energy change for the reaction. The value of the pKa changes with
temperature and can be understood qualitatively based on Le Chatelier's
principle: when the reaction is endothermic, Ka increases and pKa
decreases with increasing temperature.

**And the rules that connect structure to pKa are worth knowing in outline,
because they let you predict a pKa you have never looked up.** Linus
Pauling proposed two rules: one for successive pKa of polyprotic acids,
and one to estimate the pKa of oxyacids based on the number of O and −OH
groups. And other structural factors that influence the magnitude of the
acid dissociation constant include inductive effects, mesomeric effects,
and hydrogen bonding.

**And there is a striking example of how oxidation state changes things,
and it comes from the oxyacids of chlorine.** The effect is much larger
than could be explained by the negative charge being shared among a larger
number of oxygen atoms, which would lead to a difference in pKa of
log10(1/4) = −0.6 between hypochlorous acid and perchloric acid. As the
oxidation state of the central chlorine atom increases, more electron
density is drawn from the oxygen atoms onto the chlorine, diminishing the
partial negative charge of individual oxygen atoms, and the positive
partial charge on the hydrogen increases with a higher oxidation state.
This explains the observed increased acidity with an increasing oxidation
state in the oxyacids of chlorine.

## Polyprotic acids: three protons, three different answers

**And a polyprotic acid has more than one ionizable hydrogen, and each one
has its own dissociation constant and its own pKa.**

Phosphoric acid has three ionizable hydrogen atoms whose pKa values are
roughly 2, 7 and 12. And the values from the measurements are 2.148, 7.20
and 12.35.

**And here is the worked calculation for the first dissociation of 0.100
mol dm⁻³ phosphoric acid.** With Ka1 = 10⁻²·¹⁴⁸ = 7.09×10⁻³:


$$
K_{a1} = \frac{x^2}{0.100 - x} = 7.09\times10^{-3}
$$


**And the positive root is x = 0.02335 mol dm⁻³**, so:


$$
\text{pH} = -\log_{10}(0.02335) = 1.63
$$


**And the second dissociation contributes almost nothing to the hydrogen
ion concentration**, because Ka2 = 10⁻⁷·²⁰ = 6.3×10⁻⁸, and once the
first dissociation has produced 0.023 mol dm⁻³ of hydrogen ions, the
second dissociation is suppressed by the common ion effect. **And the
general rule for any polyprotic acid is that you can normally treat the
dissociations one at a time, in order, ignoring the later ones when
computing the earlier ones, and the rule works because each dissociation
is suppressed by the hydrogen ions the previous one made.**

**And the difference between the successive pKa values is what makes a
polyprotic acid easy to titrate,** because it means there is a pH region
where one proton is being removed and the others are not. **And the
Henderson–Hasselbalch equation can be applied to a polybasic acid only if
its consecutive pK values differ by at least 3.** Phosphoric acid is such
an acid, with gaps of 5.05 and 5.15.

## Your turn

**A: what is the pKb of an acid whose pKa is 9.245?** 14.00 − 9.245 =
4.755, and Kb = 10⁻⁴·⁷⁵⁵ = 1.76×10⁻⁵.

**A: a weak acid has Ka = 1.0×10⁻⁶. What is its pKa?** 6.00.

**A: why is methylamine a stronger base than ammonia?** Because its
conjugate acid has a higher pKa, 10.645 against 9.245, and a higher pKa
for the conjugate acid means a larger Kb for the base itself.

**A: 0.100 mol dm⁻³ of a weak base with Kb = 1.0×10⁻⁵ gives a pH of
what?** [OH⁻] ≈ √(1.0×10⁻⁵ × 0.100) = 1.0×10⁻³, so pOH = 3.00 and
pH = 11.00.

**A: a diprotic acid has pKa values of 3.00 and 8.00. Why can you treat
the first dissociation on its own?** Because the second dissociation is
suppressed by the hydrogen ions the first one produced, and the gap of 5
units is large enough for that to hold.

## What to take away

Acid strength is a number, Ka, and its logarithmic form pKa is what gets
tabulated. A base's strength is not independent at all: Ka and Kb are
linked by KaKb = Kw, so pKa + pKb = 14.00. Polyprotic acids have one pKa
per ionizable proton, each successive dissociation is suppressed by the
common ion effect, and you can normally treat them one at a time. And the
structure of the molecule, through inductive and mesomeric effects and
through oxidation state, is what sets the pKa in the first place.
