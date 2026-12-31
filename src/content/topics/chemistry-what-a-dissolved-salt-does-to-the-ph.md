---
title: "What a Dissolved Salt Does to the pH"
level: 5
subject: chemistry
unit: "G"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Table salt leaves water neutral, baking soda makes it basic and a fertilizer makes it acidic. See what the ions do once they are loose."
---
"Salt" sounds like something neutral. An acid and a base destroy each other and what is left is calm. But dip a strip of indicator paper in baking soda and it turns blue. Dip it in a solution of ammonium chloride and it turns red. The two are salts, and nobody has added any acid or base. When they came apart in the water, some of the ions remembered whose children they were.

## What is hydrolysis?

When a salt dissolves, it breaks completely into ions. The question is whether those ions **react with water**.

- The anion of a **weak** acid is a base with some strength. It takes protons from water and leaves $\mathrm{OH^{-}}$:

$$
\mathrm{CH_3COO^{-} + H_2O \rightleftharpoons CH_3COOH + OH^{-}}
$$

- The cation of a **weak** base is an acid with some strength. It gives protons:

$$
\mathrm{NH_4^{+} + H_2O \rightleftharpoons NH_3 + H_3O^{+}}
$$

- Those that come from **strong** ones do **nothing**. $\mathrm{Cl^{-}}$ has no wish to take a proton. $\mathrm{HCl}$ let go of it without a thought.

| Salt | Cation from | Anion from | pH | Example |
| --- | --- | --- | --- | --- |
| strong + strong | strong base | strong acid | 7 | $\mathrm{NaCl}$, $\mathrm{KNO_3}$ |
| weak acid | strong base | **weak** acid | > 7 | $\mathrm{CH_3COONa}$, $\mathrm{KCN}$, $\mathrm{Na_2CO_3}$ |
| weak base | **weak** base | strong acid | < 7 | $\mathrm{NH_4Cl}$, $\mathrm{NH_4NO_3}$ |
| both weak | weak base | weak acid | it depends | $\mathrm{NH_4CN}$ (> 7), $\mathrm{NH_4F}$ (< 7) |

![Three beakers with indicator. In the first, sodium and chloride ions and a green color. In the second, ethanoate ions taking a proton from water, and blue. In the third, ammonium ions giving one, and red.](/figures/hydrolysis.svg)

**The recipe for an answer.** Dissolve it. Say where each ion comes from. Write the reaction of the one that reacts. Conclude.

*$\mathrm{KCN}$ breaks up into $\mathrm{K^{+}}$ and $\mathrm{CN^{-}}$. $\mathrm{K^{+}}$ comes from a strong base and doesn't react. $\mathrm{CN^{-}}$ is the conjugate base of $\mathrm{HCN}$, a weak acid, and it hydrolyzes: $\mathrm{CN^{-} + H_2O \rightleftharpoons HCN + OH^{-}}$. It leaves $\mathrm{OH^{-}}$, so the solution is basic.*

## How do you calculate the pH?

With the constant of the conjugate, which you get from $K_w$:

$$
K_b = \frac{K_w}{K_a} \qquad K_a = \frac{K_w}{K_b}
$$

And then it is a weak base or acid like any other.

**Problem 1.** $\mathrm{CH_3COONa}$ 0.10 mol/L ($K_a = 1.8 \times 10^{-5}$). $K_b = 5.6 \times 10^{-10}$. $[\text{OH}^-] = \sqrt{5.6 \times 10^{-11}} = 7.5 \times 10^{-6}$. pOH 5.13, **pH 8.87**.

**Problem 2.** $\mathrm{NH_4Cl}$ 0.20 mol/L ($K_b = 1.8 \times 10^{-5}$). $K_a = 5.6 \times 10^{-10}$. $[\text{H}_3\text{O}^+] = 1.05 \times 10^{-5}$. **pH 4.98**.

**Problem 3. Bleach.** $\mathrm{NaClO}$ 0.50 mol/L, $K_a(\text{HClO}) = 3.0 \times 10^{-8}$. $K_b = 3.3 \times 10^{-7}$, $[\text{OH}^-] = 4.1 \times 10^{-4}$, pH 10.6. If you add acid, $\mathrm{HClO}$ forms, and with chloride, $\mathrm{Cl_2}$ gas. **Never mix bleach with an acid cleaner.** People end up in the hospital every year.

**Problem 4. Both.** $\mathrm{NH_4F}$: $K_a(\text{NH}_4^+) = 5.6 \times 10^{-10}$ and $K_b(\text{F}^-) = \frac{10^{-14}}{6.8 \times 10^{-4}} = 1.5 \times 10^{-11}$. The acid is stronger: slightly **acidic**.

## What do salts with a proton left do?

$\mathrm{HCO_3^{-}}$ can give or take. It is **amphiprotic**. Compare: as an acid, $K_{a2} = 4.7 \times 10^{-11}$. As a base, $\frac{10^{-14}}{4.3 \times 10^{-7}} = 2.3 \times 10^{-8}$. The base wins: pH about 8.3. That's why baking soda calms the stomach. $\mathrm{HSO_4^{-}}$ is only an acid: the salt $\mathrm{NaHSO_4}$ is used to lower the pH of swimming pools.

**Small ions with a high charge**, such as $\mathrm{Al^{3+}}$ and $\mathrm{Fe^{3+}}$, are acidic too. They pull so hard on the water around them that it lets go of a proton. $\mathrm{AlCl_3}$ 0.1 mol/L has a pH of 3. It isn't in the table above, but gardeners know it: with aluminum sulfate, hydrangeas turn blue.

## What if the acid and its salt are together?

You have a **buffer**: it hardly changes when you add a little acid or base.

$$
\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}
$$

**Problem 5.** One liter has 0.10 mol of $\mathrm{CH_3COOH}$ and 0.10 of $\mathrm{CH_3COONa}$: pH 4.74. You add 0.010 mol of $\mathrm{HCl}$. It turns ethanoate into acid: 0.090 and 0.110. pH $= 4.74 - 0.09 = 4.66$. In a liter of plain water it would have gone from 7 to 2.

Your blood is a buffer of $\mathrm{H_2CO_3}$ and $\mathrm{HCO_3^{-}}$ at 7.40. Below 7.0 or above 7.8 you don't live. When you run, you breathe harder to get rid of $\mathrm{CO_2}$: you are correcting your pH.

## Your turn

**Why is a solution of sodium ethanoate basic?** The ethanoate ion comes from a weak acid, so it takes protons from water and leaves OH⁻.

**Why does NaCl leave water neutral?** Its ions come from a strong acid and a strong base, and neither reacts with water.

**How do you get the constant for the hydrolysis of an anion?** Divide the ion product of water by the acid constant of its conjugate acid.

**What is a buffer?** A solution with a weak acid and its salt, or a weak base and its salt, whose pH hardly changes when some acid or base is added.

**How do you know if a salt of a weak acid and a weak base is acidic or basic?** Compare the constants of the two ions with water. The larger one decides.

## What to take away

A salt breaks into ions, and only those that come from weak acids or bases react with water. Anion of a weak acid: basic. Cation of a weak base: acidic. Both from strong: neutral. Calculate it as a weak base or acid with $K = \frac{K_w}{K_{\text{conjugate}}}$. An acid with its own salt is a buffer: $\text{pH} = \text{p}K_a + \log\frac{[\text{salt}]}{[\text{acid}]}$.
