---
title: "Strong and Weak Acids, and the pH You Get"
level: 2
subject: chemistry
unit: "G"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Acid strength is a number, and once you have it you can work out the pH of anything you like."
---
Which acid is stronger, the one in a lemon or the one in vinegar? Both
taste sour, and your tongue cannot tell you which of them gives up its
hydrogen ions more easily.

There is a number that settles it, and it says the lemon.

## How are strong and weak acids properly defined?

**Acid strength is the tendency of an acid, symbolized by the chemical
formula HA, to dissociate into a proton, H+, and an anion, A−. The
dissociation or ionization of a strong acid in solution is effectively
complete, except in its most concentrated solutions.**

**A weak acid is only partially dissociated.** In water the undissociated
acid and its ions are present together, in equilibrium with each other.

**The usual measure of the strength of an acid is its acid
dissociation constant, Ka, which can be determined experimentally by
titration methods.** Stronger acids have a larger Ka and a smaller
logarithmic constant, pKa, than weaker acids.

**The strong acids are a short list.** Examples of strong acids are
hydrochloric acid, perchloric acid, nitric acid and sulfuric acid.

| Acid | Formula | pKa |
|---|---|---|
| Perchloric acid | HClO₄ | −15 |
| Hydroiodic acid | HI | −9.5 |
| Hydrobromic acid | HBr | −8.8 |
| Hydrochloric acid | HCl | −5.9 |
| Sulfuric acid (first) | H₂SO₄ | about −3 |
| Nitric acid | HNO₃ | −1.6 |
| Citric acid (first) | C₆H₈O₇ | 3.13 |
| Hydrofluoric acid | HF | 3.17 |
| Formic acid | HCOOH | 3.75 |
| Benzoic acid | C₆H₅COOH | 4.20 |
| Acetic acid | CH₃COOH | 4.76 |
| Hydrocyanic acid | HCN | 9.21 |
| Phenol | C₆H₅OH | 9.99 |

**Anything with a pKa below about −1.7, which is the value for the
hydronium ion, behaves as a strong acid in water**, because hardly any
of it stays undissociated. Nitric acid, at −1.6, sits right on the line,
and in dilute solution it is almost completely dissociated too. That is
the leveling effect, and it is why water cannot tell you the difference
between perchloric acid and hydroiodic acid: both of them arrive in
water as fully dissociated solutions of H+.

**One thing trips people up.** Acid strength depends on the
solvent. Hydrogen chloride is a strong acid in aqueous solution, but it
is a weak acid when dissolved in glacial acetic acid.

## What is the acid dissociation constant?

**The definition is short, and it is the number that does the work.**

$$
K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}
$$

**The logarithmic form is the one that gets tabulated**, because
acid strengths span an enormous range:

$$
\text{p}K_a = -\log_{10} K_a
$$

**For acetic acid, Ka = 1.75×10⁻⁵, so pKa is 4.76.** A lower Ka
corresponds to a weaker acid, and a lower pKa to a stronger one.

**The conjugate of a weak acid is a weak base.** It is sometimes
stated that the conjugate of a weak acid is a strong base, and that
statement is incorrect. Acetic acid has Ka = 1.75×10⁻⁵, and its
conjugate base, the acetate ion, has Kb = 10⁻¹⁴/Ka = 5.7×10⁻¹⁰, which
certainly does not correspond to a strong base.

**Ka and Kb are tied together by the self-ionization of water**, and
the self-ionization constant is worth knowing by heart at 25 °C:

$$
K_w = [\text{H}^+][\text{OH}^-] = 1.0\times10^{-14}
$$

**At 25 °C the pKw is 13.9965, and the pH of a neutral solution is
half of it**, which is 6.998.

## How do you calculate pH for a strong acid?

**The first calculation is the easy one, and it is worth doing
properly because it shows what a strong acid actually does.**

**Take 0.100 mol/dm³ of hydrochloric acid.** Because the acid is
fully dissociated, every molecule has given its proton to the water, so
the hydrogen ion concentration is simply the concentration of the acid:

$$
[\text{H}^+] = 0.100\ \text{mol dm}^{-3}
$$

**The pH follows:**

$$
\text{pH} = -\log_{10}(0.100) = 1.00
$$

**The same calculation for a base goes the other way around.** A
0.100 mol/dm³ solution of sodium hydroxide gives
[OH⁻] = 0.100 mol dm⁻³, so pOH = 1.00 and pH = 13.00.

**The key thing a strong acid does is make the arithmetic trivial,
because there is no equilibrium to solve.** That is the whole difference
between a strong acid and a weak one.

## How do you calculate pH for a weak acid?

Take 0.100 mol/dm³ of acetic acid, with Ka = 1.75×10⁻⁵, and work out how
much of it actually dissociates.

**Let x be the concentration of hydrogen ions formed.** At the start
the acid is 0.100 mol/dm³ with no hydrogen ions from it, and at
equilibrium the acid has lost x, so the concentrations are:

- [H⁺] = x
- [CH₃COO⁻] = x
- [CH₃COOH] = 0.100 − x

**The dissociation constant expression becomes:**

$$
K_a = \frac{x \times x}{0.100 - x} = 1.75\times10^{-5}
$$

**Multiplying out and rearranging gives a quadratic:**

$$
x^2 + 1.75\times10^{-5}x - 1.75\times10^{-6} = 0
$$

**The positive root of that is x = 1.314×10⁻³ mol dm⁻³**, so:

$$
\text{pH} = -\log_{10}(1.314\times10^{-3}) = 2.88
$$

**There is a shortcut, and it is worth knowing because the quadratic
is tiresome.** If the acid dissociates only a little, then x is much
smaller than 0.100, and the term 0.100 − x is very nearly 0.100, so:

$$
x \approx \sqrt{K_a \times c} = \sqrt{1.75\times10^{-5}\times 0.100} = 1.32\times10^{-3}
$$

**The shortcut gives pH = 2.88 as well**, which is the check that the
approximation is safe. The rule of thumb is that the approximation holds
when the dissociation is under about 5%, and here it is 1.31%.

**Now put the two side by side, because the comparison is the point.**

| Solution | [H⁺] | pH |
|---|---|---|
| 0.100 mol/dm³ hydrochloric acid | 0.100 mol dm⁻³ | 1.00 |
| 0.100 mol/dm³ acetic acid | 1.31×10⁻³ mol dm⁻³ | 2.88 |

**The same concentration of a weak acid is about 76 times less acidic
than the same concentration of a strong acid.** The pH is only 1.88
units apart, and that gap is a factor of ten to the power 1.88.

## Your turn

**A solution of hydrochloric acid has a pH of 3. What is its
concentration in mol/dm³?** 1.0×10⁻³ mol/dm³, because a strong acid is
fully dissociated.

**A solution of acetic acid has a pH of 2.88 and a Ka of 1.75×10⁻⁵. What
is the concentration of the acid?** About 0.100 mol/dm³, since [H⁺] =
1.31×10⁻³ mol/dm³ and [H⁺] ≈ √(Ka·c).

**Why is the conjugate base of a weak acid a weak base?** Because
Ka and Kb are linked by Ka × Kb = Kw = 1.0×10⁻¹⁴, so a small Ka means a
small Kb. Acetic acid has Ka = 1.75×10⁻⁵ and acetate has
Kb = 5.7×10⁻¹⁰.

**Why can water not tell you that perchloric acid is stronger than
hydroiodic acid?** Because both are fully dissociated in water, so both
arrive as the same solution of H+ and the solvent has leveled them.

**What is the pH of 0.0100 mol/dm³ acetic acid, with Ka = 1.75×10⁻⁵?**
About 3.38, since [H⁺] ≈ √(1.75×10⁻⁵ × 0.0100) = 4.2×10⁻⁴ mol/dm³.

## What to take away

Acid strength is a number, the acid dissociation constant, and the
difference between a strong acid and a weak one is not a matter of taste
or concentration. **A strong acid at 0.100 mol/dm³ has a pH of 1.00
because it is fully dissociated, and a weak acid at the same
concentration has a pH of 2.88 because only 1.3% of it dissociates.**
Once you have the pKa, the pH of any solution follows from
arithmetic.
