---
title: "The pH of Strong and Weak Acids and Bases"
level: 5
subject: chemistry
unit: "G"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Is it strong or weak? That is the only decision. After it, one line or one quadratic equation. Fifteen cases, from battery acid to bleach."
---
The acid in a car battery burns a hole in your pants. The acid in a lemon goes on your salad. You might think that one is just more concentrated, but a lemon has more acid per liter than some dangerous solutions. The difference is in the character. In one, every molecule lets go of its proton. In the other, they hang on to it, and only a few in a hundred let go.

## What do you need?

$$
\text{pH} = -\log[\text{H}_3\text{O}^+] \qquad \text{pOH} = -\log[\text{OH}^-] \qquad \text{pH} + \text{pOH} = 14
$$

And a list that you should know by heart, because the rest are weak.

**Strong acids:** $\mathrm{HCl}$, $\mathrm{HBr}$, $\mathrm{HI}$, $\mathrm{HNO_3}$, $\mathrm{HClO_4}$, $\mathrm{H_2SO_4}$ (the first proton). **Strong bases:** hydroxides of group 1, and $\mathrm{Ca(OH)_2}$, $\mathrm{Sr(OH)_2}$, $\mathrm{Ba(OH)_2}$.

## If it is strong

It dissociates **completely**. The concentration is given to you.

**1.** $\mathrm{HNO_3}$ 0.020 mol/L: pH $= -\log 0.020 = 1.70$.

**2.** $\mathrm{Ba(OH)_2}$ 0.010: $[\text{OH}^-] = 0.020$, pOH 1.70, **pH 12.30**. Don't forget the 2.

**3. A mixture.** 200 mL of $\mathrm{HCl}$ 0.10 and 300 mL of $\mathrm{NaOH}$ 0.050. 20 mmol against 15. 5 of $\mathrm{H^{+}}$ are left in 500 mL: 0.010, pH 2.0.

**4. A trap.** $\mathrm{HCl}$ $10^{-8}$ mol/L. Would the pH be 8? An acid can't be basic. Now water counts: $h = 10^{-8} + \frac{10^{-14}}{h}$, $h = 1.05 \times 10^{-7}$, pH 6.98.

## If it is weak

Only a part $\alpha$ dissociates. The usual table:

| | HA | $\mathrm{H_3O^{+}}$ | $\mathrm{A^{-}}$ |
| --- | --- | --- | --- |
| initial | $c$ | 0 | 0 |
| equilibrium | $c(1 - \alpha)$ | $c\alpha$ | $c\alpha$ |

$$
K_a = \frac{c\alpha^2}{1 - \alpha} = \frac{x^2}{c - x}
$$

**The shortcut.** If $\frac{c}{K_a} > 400$, then $x \ll c$ and

$$
[\text{H}_3\text{O}^+] \approx \sqrt{K_ac}
$$

**5. Vinegar.** $\mathrm{CH_3COOH}$ 0.80 mol/L, $K_a = 1.8 \times 10^{-5}$. $\frac{c}{K_a}$ is 44,000: shortcut. $x = \sqrt{1.44 \times 10^{-5}} = 3.8 \times 10^{-3}$. pH 2.42. $\alpha = 0.47\%$.

**6. Without the shortcut.** $\mathrm{HF}$ 0.050, $K_a = 6.8 \times 10^{-4}$. The ratio is 74. $x^2 + 6.8 \times 10^{-4}x - 3.4 \times 10^{-5} = 0$: $x = 5.5 \times 10^{-3}$. pH 2.26, $\alpha = 11\%$.

**7. Ammonia.** 0.10 mol/L, $K_b = 1.8 \times 10^{-5}$. $[\text{OH}^-] = 1.34 \times 10^{-3}$. pOH 2.87, pH **11.13**.

![Two beakers with acid at the same concentration. In the strong one all the molecules are broken into ions. In the weak one almost all are whole and a few are broken.](/figures/dissociation-bars.svg)

**8. Backward.** An acid 0.10 mol/L has a pH of 2.87. $x = 1.35 \times 10^{-3}$. $K_a = \frac{x^2}{0.0987} = 1.85 \times 10^{-5}$.

**9. Dilution.** Dilute vinegar 100 times: $\alpha$ goes from 0.47% to 4.6%. The more dilute, the more **dissociated**, and yet the less acidic. That is **Ostwald's dilution law**: $\alpha \approx \sqrt{\frac{K_a}{c}}$.

## Who is stronger?

The larger $K_a$, or the smaller p$K_a = -\log K_a$. And the stronger an acid, the weaker its **conjugate base**:

$$
K_a \cdot K_b = K_w = 10^{-14}
$$

**10.** Same pH, 3.0. $\mathrm{HCl}$ needs 0.0010 mol/L. Ethanoic acid needs $\frac{10^{-6}}{1.8 \times 10^{-5}} + 10^{-3} = 0.057$: 57 times more. To neutralize the second you need 57 times more $\mathrm{NaOH}$, although the pH is the same. **pH measures the protons that are loose. Neutralization uses them all.**

**11. Two protons.** $\mathrm{H_2SO_3}$ 0.10, $K_{a1} = 1.5 \times 10^{-2}$, $K_{a2} = 10^{-7}$. Only the first counts for the pH: $x^2 + 0.015x - 0.0015 = 0$, $x = 0.032$, pH 1.5. And $[\text{SO}_3^{2-}] = K_{a2}$.

## Your turn

**What do you decide first in a pH problem?** Whether the acid or base is strong or weak, because that tells you if it dissociates completely.

**Why does a weak acid have a higher pH than a strong one of the same concentration?** Only a small part of its molecules gives up the proton, so there are fewer loose protons.

**When can you use the square root shortcut?** When the concentration is more than about 400 times the constant, so that little of the acid dissociates.

**What happens to the degree of dissociation when you dilute a weak acid?** It increases, although the solution becomes less acidic because there is less acid per liter.

**Do two acids with the same pH need the same amount of base to be neutralized?** They don't. The weak one is more concentrated, and it goes on giving protons until all are used.

## What to take away

Strong: it dissociates completely, and the concentration gives you the pH, counting the protons or $\mathrm{OH^{-}}$ of each molecule. Weak: $K_a = \frac{x^2}{c - x}$, or $x \approx \sqrt{K_ac}$ if $c$ is over 400 times $K_a$. For bases, find $[\text{OH}^-]$ and take the pOH from 14. When you dilute, $\alpha$ grows. An acid and its conjugate base satisfy $K_aK_b = 10^{-14}$. And always ask whether the answer makes sense.
