---
title: "The Distribution of Sample Means"
level: 5
subject: maths
unit: "L"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Averages wobble much less than single values, and they always form a bell. Learn the square-root law and the central limit theorem, and use them for elevators, dice and measurements."
---
In an elevator, there's a sign: "8 persons, 640 kg". So somebody has assumed that people weigh 80 kg on average. Some weigh 110. What if eight of them get in at once? The engineer sleeps well anyway. Not because there are no heavy people, but because eight at once is something entirely different from one at a time. In a group, the heavy ones and the light ones balance each other out, and how well they do it can be calculated with a square root.

## The average is a random variable, too

Take a sample of $n$ people and calculate the average $\bar X$. Another sample gives another average. So $\bar X$ varies as well, with its own distribution:

$$
E(\bar X) = \mu, \qquad \sigma_{\bar X} = \frac\sigma{\sqrt n}
$$

The center stays the same, and the spread shrinks with the **root** of the sample size.

**Why the root?** With independent values, the variances add: the sum has $n\sigma^2$, and so a standard deviation of $\sqrt n\,\sigma$. Divide by $n$: $\frac\sigma{\sqrt n}$.

**Example 1.** People weigh $N(75, 14)$ kg. One person over 80: $z = 0.357$: 36%. The average of 8 over 80: $\sigma_{\bar X} = \frac{14}{\sqrt8} = 4.95$: $z = 1.01$: 15.6%. The average of 50 over 80: $\frac{14}{\sqrt{50}} = 1.98$: $z = 2.53$: 0.6%.

![Three bell curves with the same center: a wide one for single people, a narrower one for groups of eight, and a needle for groups of fifty.](/figures/shrinkbells.svg)

**Example 2.** To halve the spread, you need **four** times as many. For a tenth, a hundred times as many. That's the bad news of the square-root law. Each further digit of precision costs a hundred times more work.

## The central limit theorem

And now the miracle. It doesn't matter how the single values are distributed: **for large $n$, the average is nearly normally distributed**,

$$
\bar X \approx N\left(\mu, \frac\sigma{\sqrt n}\right)
$$

and so is the sum: $S \approx N(n\mu, \sqrt n\,\sigma)$. As a rule of thumb, $n \ge 30$ is enough. If the values themselves are normal, then it holds exactly for every $n$.

**Example 3.** Dice: one is completely flat, with 1 to 6 equally likely. The average of two already has a peak like a roof. With five, it looks like a bell. $\mu = 3.5$, $\sigma = 1.708$. The average of 100 dice: $N(3.5, 0.171)$. Over 3.8? $z = 1.76$: 3.9%.

That's why the bell's everywhere in nature. A person's height is the sum of hundreds of small influences, and sums become bells. Nobody has told them to.

![Three bar charts: one die is flat, two dice form a roof, and ten dice form a bell.](/figures/dicebells.svg)

## Sums

**Example 4.** The elevator: 8 people, $S \sim N(600, 14\sqrt8) = N(600, 39.6)$. Over 640? $z = 1.01$: 15.6%, the same as before, of course. Over the real breaking limit of, say, 1,500 kg? $z = 22.7$. The sign isn't the limit. It's far, far below it.

**Example 5.** A bus driver needs 2.5 minutes on average per stop with $\sigma = 1$, whatever the distribution is. 36 stops: $N(90, 6)$ minutes. Longer than 100? $z = 1.67$: 4.7%.

**Example 6.** Rounding: each price is rounded to the nearest 10 cents, so the error's spread evenly from $-5$ to $+5$, $\sigma = \frac{10}{\sqrt{12}} = 2.89$ cents. For 100 items, the worst case is \$5. Really, $\sigma_S = 28.9$ cents: with 95%, the error's under 57 cents. Errors cancel each other out. At least the honest ones.

## Proportions

The **proportion** $\hat p$ in a sample is an average too, namely of zeros and ones:

$$
\hat p \approx N\left(p, \sqrt{\frac{pq}n}\right)
$$

**Example 7.** 52% of the voters want candidate A. In a survey of 400, does B look like the winner? $\sigma = \sqrt{\frac{0.52\cdot0.48}{400}} = 0.025$. $P(\hat p < 0.5) = P(Z < -0.8) = 21\%$. In every fifth survey, the wrong one's ahead. With 10,000 people, $\sigma = 0.005$ and $z = -4$: practically never.

The size of the country isn't in the formula. Asking 1,000 people is just as good for a small country as for a huge one. A cook doesn't need a bigger spoon for a bigger pot, if the soup's been stirred well.

## Backward

**Example 8.** How large must the sample be so that the average differs from $\mu$ by less than 2 kg with 95%? $1.96\cdot\frac{14}{\sqrt n} < 2$: $n > 188.2$: 189.

**Example 9.** A machine fills $N(500, 10)$ g. Each hour, somebody weighs 25 bags. Between which limits should the average be in 99% of the cases? $500 \pm 2.575\cdot2 = 494.9$ to $505.1$. If it's outside, the machine's stopped. A single bag of 490 g isn't a reason for alarm ($z = -1$). An average of 490 is ($z = -5$).

**Example 10.** With which probability do two samples of 50 people differ by more than 5 kg in their average? The difference has $\sigma = \sqrt{1.98^2 + 1.98^2} = 2.8$: $z = 1.79$: $2\cdot0.0367 = 7.3\%$. So if two school classes differ by five kilos, you don't have to look for a reason right away.

## What it isn't

| Wrong | Right |
| --- | --- |
| "With a large $n$, the values become normal." | The **averages** do. The values stay as they are. |
| "$\sigma$ gets smaller." | $\sigma_{\bar X}$ does. The spread among people doesn't change. |
| "After ten tails, heads is due." | The coin has no memory. Later tosses only dilute the ten. |
| "A large sample is always good." | Not if it's been chosen badly. |

**Example 11.** After 10 tails in a row, you toss 990 more times and get 495 heads. Share: $\frac{495}{1000} = 49.5\%$. The ten haven't been made up for. They've just been watered down. That's the whole secret of the law of large numbers.

## Your turn

**What's the standard deviation of the average of $n$ values?** $\frac{\sigma}{\sqrt{n}}$.

**You want half the spread. How many more values do you need?** Four times as many.

**What does the central limit theorem say?** For large samples, the average is nearly normally distributed, whatever the distribution of the single values.

**Does the size of the population matter for a survey?** Practically not. Only the size of the sample matters, and that it's chosen at random.

**Is a single value of 490 as surprising as an average of 490?** No. For a single value it may be one sigma away, for an average of 25 it's five.

## What to take away

Averages keep the center and lose the spread: sigma divided by the root of n. And they form a bell, no matter where they come from.
