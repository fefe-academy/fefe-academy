---
title: "Percent Chains, Compound Interest and Depreciation"
level: 3
subject: maths
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Growing by a percentage again and again is one multiplication repeated. With powers and logarithms you can go forward, backward, and find the time."
---
Your great-grandmother put 100 into the bank when she was born, at 3% a year, and then she forgot about it. At 90, she finds the little book in a drawer. How much is it now? She hopes for 370: that's 90 times 3, plus what she put in. The woman at the bank smiles, types something, and turns the screen around. It says 1,430.

## One multiplication for each change

To go up by 3%, multiply by 1.03. To go down by 20%, multiply by 0.80. This number's called the **growth factor**, and everything in this lesson is built from it.

$$
\text{factor} = 1 + \frac{p}{100} \qquad \text{or} \qquad 1 - \frac{p}{100}
$$

**Example 1.** A price goes up by 10%, then up by 20%, then down by 30%. Multiply: $1.10 \cdot 1.20 \cdot 0.70 = 0.924$. In the end, it's 7.6% cheaper. If you add the percentages, you get zero, and that's wrong, because each percentage belongs to a different amount.

**Example 2.** What raise makes up for a 20% cut? $0.80 \cdot f = 1$, $f = 1.25$. So you need 25%, and not 20.

## Compound interest

If you leave the interest in the bank, then next year it earns interest, too. Each year is one more multiplication by the same factor:

$$
C = C_0 \cdot (1 + r)^t
$$

$C_0$ is what you start with, $r$ the rate as a decimal, $t$ the time in years.

**Example 3.** Great-grandma: $100 \cdot 1.03^{90} = 1430$. With **simple** interest, where you take it out each year, it really would've been 370. In the first ten years, you'd hardly have noticed the difference, 134 against 130.

![Two curves over 90 years, both starting at 100. The straight line of simple interest reaches 370, and the curve of compound interest bends upward and reaches 1,430.](/figures/compound.svg)

**Example 4.** The bank may pay more often. A yearly rate of 6%, added **every month**, means 0.5% twelve times: $1.005^{12} = 1.0617$. So you really get 6.17% a year. That's called the **effective annual rate**, and it's the only number that lets you compare two offers.

In general, with $n$ payments a year: $C = C_0 \left(1 + \frac rn\right)^{n t}$.

## Three questions, three tools

| You're looking for | Tool | Result |
| --- | --- | --- |
| the start $C_0$ | divide | $C_0 = \frac{C}{(1 + r)^t}$ |
| the rate $r$ | root | $1 + r = \sqrt[t]{\frac{C}{C_0}}$ |
| the time $t$ | logarithm | $t = \frac{\log (C / C_0)}{\log(1 + r)}$ |

**Example 5.** You'll need 5,000 in 6 years, and the bank pays 4%. You have to put in $\frac{5000}{1.04^6} = 3951.57$ now. Money that comes later is worth less today.

**Example 6.** A house went from 120,000 to 180,000 in 9 years. That's 50% altogether. But it isn't 5.6% a year. $\sqrt[9]{1.5} = 1.0461$, so it's 4.6% a year.

**Example 7.** When will your money have doubled, at 2.5%? $1.025^t = 2$, so $t = \frac{\log 2}{\log 1.025} = 28.07$ years. It doesn't matter at all if you start with 10 or with a million.

## Going down

Things lose value in the same way. It's called **depreciation**, and the factor's less than 1.

**Example 8.** A car costs 24,000 and loses 15% of its value each year. After 5 years: $24000 \cdot 0.85^5 = 10649$. It never gets to zero. When is it worth half? $\frac{\log 0.5}{\log 0.85} = 4.27$ years.

![Bars for the value of a car over eight years. Each bar is 85 percent as high as the one before, and a dashed line marks half of the price.](/figures/depreciation.svg)

**Example 9.** Your savings have a hole in them, too. The bank gives you 2%, but prices rise by 3%. What's your money worth after ten years, in what it can buy? $\left(\frac{1.02}{1.03}\right)^{10} = 0.907$. The number in the book gets bigger, but you can buy 9% less with it. That's **inflation**.

Here's a habit worth having. Before you calculate, say if the result should be bigger or smaller than what you started with, and roughly by how much. Somebody who gets 1.43 million for great-grandma typed 1.3 and not 1.03, and ought to notice.

**Example 10.** Two things can also race each other. A city with 50,000 people grows by 2% a year, and a town with 20,000 grows by 5%. When does the town catch up? Set them equal: $50000 \cdot 1.02^t = 20000 \cdot 1.05^t$. Divide, so that all the powers are on one side: $2.5 = \left(\frac{1.05}{1.02}\right)^t$. Now there's just one exponent, and $t = \frac{\log 2.5}{\log 1.02941} = 31.6$ years. Nobody grows like that for thirty years, though. A formula will happily go on forever, and it's your job to say when it stops making sense.

## Your turn

**By what do you multiply for a loss of 7%?** By 0.93.

**A price goes up 50%, then down 50%. Is it the same again?** No. $1.5 \cdot 0.5 = 0.75$, so it's 25% lower.

**What's 800 after 3 years at 5%?** $800 \cdot 1.05^3 = 926.10$.

**Which operation finds the time?** A logarithm, since the time's in the exponent.

**Why's 1% a month more than 12% a year?** Because $1.01^{12} = 1.1268$. The interest earns interest, so it's 12.68%.

## What to take away

Every percentage is a factor, and a chain of them is a product. C = C₀(1 + r)^t: divide to find the start, take a root for the rate, and a logarithm for the time.
