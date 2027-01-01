---
title: "Acid-Base Problems from Start to Finish"
level: 5
subject: chemistry
unit: "G"
order: 12
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Every pH problem begins with the same question: what's in the glass after everything that reacts has reacted? Answer that, and only five cases are left."
---
At four in the morning, a tank truck skids off an icy road, and twenty tons of hydrochloric acid run toward a creek. The firefighters arrive and have a few minutes to decide. Water alone would only carry it on. A strong base would work, but if you take too much, you have a second disaster. So they call for a truck with soda ash or limestone. How many tons? And how will they know that it's enough? Somebody with a pocket calculator and a cold nose works it out on the hood of a car.

## First react, then calculate

People lose more points here through order than through chemistry. So:

1. Write down **everything** you have, in moles (or millimoles).
2. Is there an acid and a base? Let them react **completely**, until one is gone.
3. Look at what's **left**, and divide by the **new** volume.
4. Now decide which case it is:

| What's left? | Case | Formula |
|---|---|---|
| strong acid or base in excess | strong | $[\mathrm{H^{+}}] = c$ |
| only weak acid | weak | $[\mathrm{H^{+}}] = \sqrt{K_a c}$ |
| weak acid **and** its salt | buffer | $pH = pK_a + \log\frac{n_{\text{salt}}}{n_{\text{acid}}}$ |
| only the salt | hydrolysis | $[\mathrm{OH^{-}}] = \sqrt{\frac{K_w}{K_a}c}$ |
| strong and weak acid together | the strong one decides | $[\mathrm{H^{+}}] = c_{\text{strong}}$ |

![A decision tree. After the reaction, it asks if something strong is left, then if weak acid, salt or both are left, and leads to the five formulas.](/figures/five-cases.svg)

## The same acid, five times

50.0 mL of 0.100 M acetic acid, $K_a = 1.8 \times 10^{-5}$, $pK_a = 4.74$: that's 5.00 mmol. You add 0.100 M $\mathrm{NaOH}$.

- **0 mL:** only weak acid. $\sqrt{1.8 \times 10^{-5} \times 0.100}$, pH **2.87**.
- **10.0 mL:** 1.00 mmol of base. Left: 4.00 of acid and 1.00 of salt. Buffer: $4.74 + \log\frac{1}{4}$, pH **4.14**.
- **25.0 mL:** 2.50 and 2.50. pH = $pK_a$ = **4.74**.
- **50.0 mL:** only salt, 5.00 mmol in 100 mL. $\sqrt{\frac{10^{-14}}{1.8 \times 10^{-5}} \times 0.0500}$, pH **8.72**.
- **60.0 mL:** 1.00 mmol of $\mathrm{NaOH}$ too much, in 110 mL: 0.0091 M, pH **11.96**.

Five cases, one glass. Whatever mixture somebody gives you, it's one of these points.

## Recognize the case, even in disguise

**Example 1.** 100 mL of 0.20 M ammonia and 50 mL of 0.20 M $\mathrm{HCl}$. In mmol: 20 and 10. They react, and 10 of $\mathrm{NH_3}$ and 10 of $\mathrm{NH_4^{+}}$ are left. A buffer, at its center: pH = $pK_a$ = 9.25. There was no buffer in any bottle. You've made one.

**Example 2.** 30 mL of 0.10 M $\mathrm{HCl}$ and 20 mL of 0.10 M $\mathrm{NaOH}$. Left: 1.0 mmol of strong acid in 50 mL: 0.020 M, pH 1.70.

**Example 3.** 0.010 M $\mathrm{HCl}$ with 0.10 M acetic acid. The strong one sets $[\mathrm{H^{+}}] = 0.010$. And the weak one? $[\mathrm{A^{-}}] = \frac{1.8 \times 10^{-5} \times 0.10}{0.010} = 1.8 \times 10^{-4}$. It adds 2%. pH 2.0. Alone, it'd have given ten times more, but the strong acid holds it back.

## Backward: from the pH

**Example 4.** A weak acid, 0.150 M, has pH 2.69. $[\mathrm{H^{+}}] = 2.04 \times 10^{-3}$. $K_a = \frac{(2.04 \times 10^{-3})^2}{0.150 - 0.002} = 2.8 \times 10^{-5}$.

**Example 5: an unknown solid acid.** 0.366 g of it need 30.0 mL of 0.100 M $\mathrm{NaOH}$. After half of that, the pH was 4.20. So 3.00 mmol: $M = 122$ g/mol, and $pK_a = 4.20$, since halfway, it's equal to the pH. A table says benzoic acid. Two readings, and it has a name.

![A titration curve with the point of equivalence at 30 milliliters and the halfway point at 15, where the pH is equal to the pKa.](/figures/half-way.svg)

## The truck

20 t of 32% $\mathrm{HCl}$: $\frac{20 \times 10^6 \times 0.32}{36.5} = 175{,}000$ mol. With soda ash, $\mathrm{Na_2CO_3 + 2\,HCl}$: 87,700 mol, 9.3 t. What if they take 12 t? The rest turns into bicarbonate, or stays as carbonate, and the pH ends up between 8 and 10. Not nice for the creek, but no disaster. With 12 t of $\mathrm{NaOH}$, there'd be 125,000 mol of $\mathrm{OH^{-}}$ too many, and every fish would be dead. That's why they use a weak base.

## Your turn

**What's the first thing to do when an acid and a base are mixed?** Let them react completely in moles, and see what's left.

**What makes a buffer?** A weak acid together with its salt, or a weak base with its salt, in similar amounts.

**What's the pH halfway to the equivalence point of a weak acid?** It's equal to the $pK_a$.

**A strong and a weak acid are in the same glass. Which one decides the pH?** The strong one. It also holds back the weak one.

**Why may you use moles in the buffer formula in place of concentrations?** Both are in the same volume, so it cancels.

## What to take away

First let acid and base react completely, in moles, and then look at what's left in the new volume. It's always one of five cases: something strong, a weak acid or base, a buffer, a salt, or strong with weak. At half the equivalence volume, the pH is the $pK_a$. Check whether your result makes sense before you go on.
