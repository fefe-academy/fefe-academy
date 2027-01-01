---
title: "When the Binomial Looks Normal"
level: 4
subject: maths
unit: "L"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Toss a coin a thousand times, and the jagged bars become a smooth bell. With it, you can answer in one line what would otherwise take hours."
---
How likely is it to get at least 530 heads in 1,000 tosses? With the binomial formula, you'd have to add up 471 numbers, and each of them has a binomial coefficient with hundreds of digits. Abraham de Moivre, who lived in London coffeehouses by answering the questions of gamblers, didn't want to do that, either. In 1733, he looked at the bars for a long time, until he noticed which curve they were drawing.

## The bars become a bell

![Three binomial distributions with n equals 4, 16 and 64. The bars become narrower and look more and more like a bell curve.](/figures/bellbars.svg)

$X \sim B(n, p)$: the number of hits in $n$ tries. You know its mean and its deviation:

$$
\mu = np \qquad \sigma = \sqrt{np(1 - p)}
$$

For a large $n$, you can replace it by a normal distribution with **the same** $\mu$ and $\sigma$:

$$
B(n, p) \approx N\left(np, \sqrt{np(1 - p)}\right)
$$

**When's $n$ large enough?** If $np \ge 5$ and $n(1 - p) \ge 5$. 

**Example 1.** $B(40, 0.3)$: 12 and 28. Good. $B(40, 0.02)$: 0.8. No! Here, the bars are all pressed against the left wall, and that doesn't look like a bell.

## Half a step more

The binomial has bars, each 1 wide. The bar for 530 reaches from 529.5 to 530.5. So if you want it included, you have to begin at 529.5. This is called the **continuity correction**.

![Bars around 530 under a smooth curve. The bar for 530 runs from 529.5 to 530.5.](/figures/halfstep.svg)

| Binomial | Normal |
| --- | --- |
| $P(X \le k)$ | $P(Y \le k + 0.5)$ |
| $P(X < k)$ | $P(Y \le k - 0.5)$ |
| $P(X \ge k)$ | $P(Y \ge k - 0.5)$ |
| $P(X = k)$ | $P(k - 0.5 \le Y \le k + 0.5)$ |

Don't learn it by heart. Draw the bar, and ask yourself: is it supposed to be in or out?

**Example 2.** 1,000 tosses: $\mu = 500$, $\sigma = \sqrt{250} = 15.81$. $P(X \ge 530) = P(Y \ge 529.5) = P\left(Z \ge \frac{29.5}{15.81}\right) = P(Z \ge 1.87) = 1 - 0.9693 = 0.0307$. The exact value, with a computer: 0.0310. That's astonishingly good, for one line.

**Example 3.** Without the correction: $z = 1.90$: 0.0287. You can see the difference in the third decimal. For small $n$, it's much larger.

**Example 4.** How good is it for $n = 20$, $p = 0.5$? $P(X = 10)$ exactly: $\frac{184756}{1048576} = 0.1762$. Normal: $\mu = 10$, $\sigma = 2.236$: $P(-0.224 \le Z \le 0.224) = 0.1769$. Already with 20, the error is below 0.5%.

## Applied

**Example 5.** An airline sells 320 tickets for 300 seats, since on average, 8% don't show up. $X$ = number who come, $B(320, 0.92)$: $\mu = 294.4$, $\sigma = 4.85$. Too many: $P(X \ge 301) = P\left(Z \ge \frac{300.5 - 294.4}{4.85}\right) = P(Z \ge 1.26) = 0.104$. On one flight in ten, somebody has to stay behind. With 315 tickets: $\mu = 289.8$, $\sigma = 4.81$, $z = 2.22$: 1.3%.

**Example 6.** A multiple-choice test with 60 questions and 4 answers each. You guess everything. What's the probability of 24 or more right? $\mu = 15$, $\sigma = 3.35$. $z = \frac{23.5 - 15}{3.35} = 2.53$: 0.57%. Better study.

**Example 7.** Between: 200 rolls of a die, 30 to 40 sixes. $\mu = 33.3$, $\sigma = 5.27$. $z_1 = \frac{29.5 - 33.33}{5.27} = -0.73$, $z_2 = \frac{40.5 - 33.33}{5.27} = 1.36$. $0.9131 - 0.2327 = 0.680$.

**Example 8.** Backward: how many heads in 100 tosses would make you suspicious? 95% of all results lie within $\mu \pm 1.96\sigma = 50 \pm 9.8$: from 41 to 59 or so. With 62 heads, something's wrong, or you've been rather lucky. That's how scientists decide whether an effect is real.

## Why does it happen?

A binomial variable's a **sum** of many small independent pieces, each of them 0 or 1. And whenever many small independent influences are added, a bell comes out. It doesn't matter what the single pieces look like. This is the **central limit theorem**, maybe the most beautiful in all of statistics. Your height is the sum of hundreds of genes and thousands of lunches: a bell. The error of a measurement: a bell. The balls in a Galton board bounce left or right at each nail: a bell.

**Example 9.** The more tries, the closer the **proportion** is to $p$: $\sigma$ of the proportion is $\sqrt{\frac{p(1 - p)}{n}}$. With $n = 100$: 5%. With 10,000: 0.5%. For ten times the precision, you need a hundred times as many. So a poll of 1,000 people has an uncertainty of about 3 points: $1.96\sqrt{\frac{0.25}{1000}} = 3.1\%$. Now you know where the number at the bottom of every poll comes from.

## Your turn

**Which $\mu$ and $\sigma$ do you take for the normal curve?** $np$ and $\sqrt{np(1 - p)}$.

**When may you use the approximation?** When $np$ and $n(1 - p)$ are both at least 5.

**How do you write $P(X \ge 20)$ with the correction?** $P(Y \ge 19.5)$.

**Why do you need the half step?** Because the bar for a whole number reaches half a unit to each side.

**What's behind the bell shape?** Many small independent influences that are added up.

## What to take away

For many tries, replace the binomial by the bell with the same mean and the same deviation. Check that np and n(1 − p) are at least 5, and give each bar its half step.
