---
title: "Mixtures and Alloys"
level: 2
subject: maths
unit: "C"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Coffee blends, acid and gold rings: whatever you mix, one thing stays the same. Solve every mixture problem with one table."
---
You've got a liter of orange juice and a liter of water. Mix them, and it's half juice. Easy. But what if the first jug already has some water in it, and there are three liters of the other one? Nearly every mixture problem looks like a mess when you first read it. Don't worry. There's only one idea in all of them: **nothing gets lost**. Whatever was in the two jugs before is in the big jug now.

## One table for everything

Write down three columns: the **amount**, the **concentration** (or price), and the product of the two, which is what you're really interested in. Then add the columns for the amounts and the products. **Never add the middle one.**

**Example 1.** 4 L of juice with 30% fruit are mixed with 6 L of juice with 80% fruit. What's the percentage of fruit in the mixture?

| | Liters | Part fruit | Liters of fruit |
| --- | --- | --- | --- |
| Juice A | 4 | 0.30 | 1.2 |
| Juice B | 6 | 0.80 | 4.8 |
| Mixture | 10 | $x$ | 6.0 |

There are 6 L of fruit in 10 L, so $x = 0.6$. That's 60%, and not the average, 55%. There's more of B, so the result is closer to B.

![A seesaw with 30 percent on the left end and 80 percent on the right. A bucket of 4 liters hangs on the left and one of 6 liters on the right. It balances at 60 percent, which is 30 from the left and 20 from the right.](/figures/mixseesaw.svg)

The picture shows it as a seesaw. The heavier bucket is closer to the balance point. The distances are 30 and 20, and they're just the other way round from the amounts, 6 and 4. So $4 \cdot 30 = 6 \cdot 20$.

## Prices work the same way

**Example 2.** A shop mixes 15 kg of coffee at \$12 a kilogram with 5 kg at \$20. What should a kilogram of the blend cost?

$$
\frac{15 \cdot 12 + 5 \cdot 20}{15 + 5} = \frac{180 + 100}{20} = 14 \text{ dollars}
$$

## When you're looking for an amount

**Example 3.** How many liters of an 80% acid do you have to add to 30 L of a 20% acid to get a 40% acid?

| | Liters | Part acid | Liters of acid |
| --- | --- | --- | --- |
| First | 30 | 0.20 | 6 |
| Second | $x$ | 0.80 | $0.8x$ |
| Mixture | $30 + x$ | 0.40 | $0.4(30 + x)$ |

The last column has to add up:

$$
6 + 0.8x = 0.4(30 + x) \quad\Rightarrow\quad 6 + 0.8x = 12 + 0.4x \quad\Rightarrow\quad 0.4x = 6 \quad\Rightarrow\quad x = 15
$$

Check: $6 + 12 = 18$ L of acid in 45 L is 40%.

**Example 4.** You want 12 kg of nuts for \$9 a kilogram, mixed from nuts at \$7 and nuts at \$13. How much of each? If there are $x$ kg of the cheap ones, there are $12 - x$ of the others.

$$
7x + 13(12 - x) = 9 \cdot 12 \quad\Rightarrow\quad 156 - 6x = 108 \quad\Rightarrow\quad x = 8
$$

So 8 kg of the cheap ones and 4 kg of the expensive ones. With the seesaw, you can see it at once: 9 is 2 away from 7 and 4 away from 13, so the amounts are as 4 to 2.

## Adding pure water, or boiling it away

Water's simply a liquid with 0% acid, and pure acid has 100%.

**Example 5.** How much water has to be added to 2 L of a 90% cleaner to make it 30%? The cleaner doesn't change: $2 \cdot 0.9 = 1.8$ L. That has to be 30% of the new amount: $1.8 \div 0.3 = 6$ L. So add 4 L of water.

**Example 6.** In seawater there's 3.5% salt. How much water has to evaporate from 100 kg before it's 10% salt? The 3.5 kg of salt stay. $3.5 \div 0.1 = 35$ kg. So 65 kg of water have to go.

In both cases, ask the same question: **what didn't change?** Then work out everything from that.

## Gold

Pure gold is too soft for a ring, so it's melted together with silver and copper. A mixture of metals is an **alloy**, and the part of it that's pure gold is called its **fineness**. A stamp with 750 on a ring means $\frac{750}{1000}$, or 75%.

**Example 7.** A jeweler melts 40 g of gold with a fineness of 0.900 together with 60 g of 0.750. What's the fineness now?

$$
\frac{40 \cdot 0.9 + 60 \cdot 0.75}{100} = \frac{36 + 45}{100} = 0.81
$$

Before you trust a result, look at it. A mixture is always **between** the two things that went in, and closer to the one there was more of. If you mix 20% with 80% and get 85%, there's something wrong with the algebra and not with the acid.

## Your turn

**1 L with 10% and 1 L with 50%: what's the mixture?** 30%. With equal amounts, it's just the average.

**Which column must you never add in a mixture table?** The one with concentrations or prices per kilogram. Only amounts and products can be added.

**5 L of a 40% solution: how much is pure?** 2 L, because 5 · 0.4 = 2.

**What stays the same when you add water to juice?** The amount of pure fruit. Only the total gets bigger, so the percentage falls.

**Can you make a 60% acid out of a 20% and a 50% acid?** No. Every mixture lies between the two, so 50% is the most you could come close to.

## What to take away

Nothing gets lost: the pure amounts add up, and so do the totals. Multiply each amount by its concentration or price, and never add the concentrations themselves. The mixture lies between the two, closer to the bigger amount.
