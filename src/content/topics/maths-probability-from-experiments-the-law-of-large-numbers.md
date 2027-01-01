---
title: "Probability from Experiments: The Law of Large Numbers"
level: 2
subject: maths
unit: "M"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "No formula tells you how often a thumbtack lands on its back. Throw it, count, and learn what long series can tell you and what they can't."
---
How likely is it that a slice of bread lands on its buttered side? Laplace can't help you, since the two sides aren't equally likely. There's no formula for weather, either, and none for whether a 17-year-old will have a car accident. But insurance companies make a living from knowing numbers like that. They don't have a crystal ball. They count.

## Relative frequency

Repeat an experiment $n$ times, and count how often $A$ happens:

$$
h(A) = \frac{\text{how often } A \text{ happened}}{n}
$$

**Example 1.** Somebody throws a thumbtack.

| Throws | 10 | 50 | 100 | 500 | 1,000 | 5,000 |
| --- | --- | --- | --- | --- | --- | --- |
| On its back | 8 | 27 | 64 | 305 | 617 | 3,062 |
| $h$ | 0.80 | 0.54 | 0.64 | 0.610 | 0.617 | 0.612 |

At first, the number jumps around wildly. Then it gets calmer and calmer. It settles near 0.61. That's the **law of large numbers**: if you repeat something very often under the same conditions, its relative frequency gets close to its probability.

![A graph of the relative frequency against the number of throws. It swings a lot at first and then settles close to a dashed line at 0.61.](/figures/tackcurve.svg)

So you can use it in two directions. If you know the probability, you know roughly what will happen in a long series. And if you don't, a long series tells you the probability.

## What does "roughly" mean?

**Example 2.** You throw a fair coin. The share of heads gets closer to 50%. But what about the **number** of heads? After 100 throws, it might be 54, so 4 too many. After 10,000, maybe 5,060, 60 too many. The share has come closer, from 54% to 50.6%, although the difference in number has grown. The coin doesn't make up for anything. The extra ones just get drowned in the crowd.

As a rule of thumb, the share is usually within about $\frac{1}{\sqrt{n}}$ of the true value. With 100 throws that's 0.1, and with 10,000 it's 0.01.

## The coin has no memory

Red has come up six times in a row at the roulette table. Now it "has to" be black, doesn't it? No. The wheel doesn't know what happened before. Each time, it's the same chance again. It's called the **gambler's fallacy**. On an August evening in 1913, black came up 26 times in a row in Monte Carlo. From about the fifteenth on, people put piles of money on red. They lost millions.

The law of large numbers is about the **long run**. About the next throw, it says nothing at all.

## Is this die fair?

**Example 3.** A die's thrown 600 times. You'd expect each number about 100 times. The six comes up 112 times. Suspicious? $\frac{112}{600} = 0.187$ instead of 0.167. The rule of thumb allows for about $\frac{1}{\sqrt{600}} \approx 0.04$. So that's normal. And with 6,000 throws and 1,120 sixes? It's the same share, but now only about 0.013 is allowed, and the difference is 0.02. Now I'd look for another die.

## Where the numbers come from

**Example 4.** In a region, 2,300 of 92,000 houses had a burst pipe in ten years. So the chance per house and year is about $\frac{2300}{92000 \cdot 10} = 0.25\%$. If the average damage is \$6,000, the insurance has to take at least $0.0025 \cdot 6000 = \text{\textdollar}15$ per house and year, just for that. For one house, nobody can say what'll happen. For 92,000 houses, they can say it pretty exactly.

**Example 5. Simulation.** How likely is it that among 5 people, two are born on the same day of the week? You could calculate it. Or you let a computer draw five numbers from 1 to 7, ten thousand times, and count how often two are the same. It'd say something like 0.85. The exact value is $1 - \frac{7 \cdot 6 \cdot 5 \cdot 4 \cdot 3}{7^5} \approx 0.850$. Engineers, doctors and weather services do it like that every day, when a formula would be too complicated.

## Two ways that lead to one number

Laplace's rule and counting aren't enemies. For a fair die, you can calculate $\frac{1}{6}$ without ever touching it, and then you can throw it six thousand times and get something close to that. If the two don't agree, either the die isn't fair, or your idea of it was wrong. That's just how science works everywhere else. A theory makes a prediction, and an experiment checks it.

## Your turn

**When do you need experiments instead of Laplace's rule?** When the outcomes aren't equally likely, or nobody knows how likely they are.

**What does the law of large numbers say?** In a long series, the relative frequency gets close to the probability.

**A coin has shown heads five times in a row. What's the chance of tails now?** Still one half. The coin has no memory.

**340 of 2,000 seeds didn't grow. What's the chance that a seed grows?** About 83%.

**With more throws, does the number of heads get closer to exactly half?** Not the number, only the share. The difference in number usually even grows.

## What to take away

Without equal chances, count: the relative frequency in a long series is a good estimate of the probability, usually to within 1 over the root of n. But chance has no memory, and the long run says nothing about the next throw.
