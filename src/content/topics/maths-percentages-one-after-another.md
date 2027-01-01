---
title: "Percentages One After Another"
level: 2
subject: maths
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When percentage changes follow each other, you multiply and never add. That one idea explains inflation, sales, losses that are hard to recover and the truth behind many headlines."
---
A stock loses 50% one year and gains 50% the next. The news might say that on average nothing happened. In reality 100 dollars became 50, and then 75. A quarter of the money is gone. Percentages that follow each other behave in ways that trick almost everyone, and the cure is to turn each of them into a multiplier.

## How do you chain percentage changes?

A rise of $r$ percent multiplies by $1 + \frac{r}{100}$, and a fall multiplies by $1 - \frac{r}{100}$. If several changes happen one after another, multiply all their factors:

$$
V_{\text{final}} = V_{\text{initial}} \times f_1 \times f_2 \times f_3 \times \cdots
$$

A town has 20,000 people. Its population grows by 4%, then by 6%, and then falls by 3%:

$$
20{,}000 \times 1.04 \times 1.06 \times 0.97 = 21{,}387
$$

The total factor is $1.0693$, a rise of 6.9%. Adding the percentages, $4 + 6 - 3 = 7$, comes close here because the changes are small. With large changes it fails badly.

## Why don't percentages add up?

Each percentage applies to the amount at that moment. After a rise of 10% on 100 dollars you have 110. The next 10% is taken from 110, so it adds 11, and not 10. The extra dollar is 10% of the first 10%.

You can see it in the algebra. $(1 + a)(1 + b) = 1 + a + b + ab$. Adding the percentages gives you only $a + b$, and it misses the term $ab$. For two changes of 2%, that term is 0.04%, which nobody will notice. For two of 50%, it is 25%.

### Does the order matter?

It doesn't change the final value, because factors can be multiplied in any order. A rise of 30% followed by a fall of 10% ends in the same place as the fall followed by the rise. The values in between are different, though.

## How do you find a missing change?

A price rose 25% in January. By December it was only 10% above its original value. What happened in between?

Let $f$ be the missing factor: $1.25 \times f = 1.10$, so $f = 0.88$. The price fell by 12%, and not by 15%.

### How hard is it to recover from a loss?

If something falls by 20%, its factor is 0.8, and to undo it you need $\frac{1}{0.8} = 1.25$, a rise of 25%. The larger the loss, the worse it gets.

| Loss | Rise needed to recover |
| --- | --- |
| 10% | 11.1% |
| 20% | 25% |
| 50% | 100% |
| 75% | 300% |
| 90% | 900% |

## What is an average rate of change?

A company sells 50% more in its first year and 6% more in its second. What was the average yearly growth?

The total factor is $1.50 \times 1.06 = 1.59$. The average is the single factor $f$ that, applied twice, does the same: $f^2 = 1.59$, so $f = \sqrt{1.59} = 1.261$. That is 26.1% a year. The ordinary mean of 50 and 6 would have said 28%.

For three years you take the cube root, and for $n$ years the $n$-th root. This kind of average is called the **geometric mean**, and it is the right one whenever quantities multiply.

## What does inflation do to money?

Inflation is the rise of prices in general. Suppose prices go up 3% a year for 10 years. The factor is $1.03^{10} = 1.344$, so what costs 100 dollars today will cost 134.

Now look at it from the other side. If you keep 100 dollars in a drawer, after those ten years they will buy only $\frac{100}{1.344} = 74.4$ dollars' worth of today's goods. The bill hasn't changed, but it has lost about a quarter of its value.

If your salary rises by 5% while prices rise by 3%, your **real** raise isn't exactly 2%. It is $\frac{1.05}{1.03} = 1.0194$, or 1.94%. You divide, because the prices change what each dollar can buy.

## How do you read a headline?

"Unemployment falls by 2%." By 2% of what? From 10% it could go to 8%, which would be a fall of 2 percentage points, or to 9.8%, a fall of 2% of its value. A careful writer says which. When you read a percentage, look for three things: what it is a percentage of, the starting value and the period of time.

A drug that "doubles the risk" can take it from 1 in a million to 2 in a million. The relative change is 100% and the absolute one is almost nothing. Both numbers are true, and only together do they tell the story.

## Your turn

**What single change is equivalent to a rise of 20% followed by another of 15%?** The factor is $1.20 \times 1.15 = 1.38$, so it is equivalent to a rise of 38%. The second rise also acts on what the first one added.

**Why does a fall of 50% need a rise of 100% to undo it?** After the fall you have half. To get back to the start you must double what is left, and doubling is a rise of 100%.

**A value rises by 10% every year for three years. What is the total rise?** The factor is $1.10^3 = 1.331$, which is a rise of 33.1%. The extra 3.1% comes from the rises on earlier rises.

**Why is the ordinary average wrong for growth rates?** Growth rates multiply each other. The average has to be the factor that gives the same product when it is repeated, and that is the root of the product.

**What does it mean that a salary has risen by 4% in real terms?** It means that the person can buy 4% more than before, after taking the rise in prices into account. It is found by dividing the salary factor by the price factor.

## What to take away

Turn every percentage change into a factor and multiply the factors. Adding percentages is only an approximation, and it fails when the changes are large. To undo a change, divide by its factor. For an average rate, take the root of the total factor. When you meet a percentage in the news, ask what it is a percentage of.
