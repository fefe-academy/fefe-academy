---
title: "Discrete Random Variables: Mean and Standard Deviation"
level: 4
subject: maths
unit: "L"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Turn chance into numbers: what you win on average, how much it varies, and why the insurance company sleeps well at night."
---
A stranger offers you a game. You toss a coin until it shows heads for the first time. First toss: you get 2 dollars. Second: 4. Third: 8, and so on, doubling every time. How much would you pay to play? Ten dollars? Twenty? Mathematics says: your average winnings are infinite. But nobody in the world would pay a thousand dollars for it. Nicolaus Bernoulli thought this up in 1713, and people are still arguing about it.

## A number that depends on chance

A **random variable** $X$ gives each outcome a number: how many heads, how much money, how many children. It's **discrete** if you can list its values. Its **distribution** is the table with all the values and their probabilities.

- $p_i \ge 0$
- $\sum p_i = 1$

**Example 1.** Three coins, $X$ = number of heads:

| $x$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $P(X = x)$ | $\frac 18$ | $\frac 38$ | $\frac 38$ | $\frac 18$ |

$P(X \ge 2) = \frac 48$. $P(X \ge 1) = \frac 78$.

![The distribution of the number of heads with three coins as four bars, with the mean marked at one and a half.](/figures/probbars.svg)

## The mean

$$
\mu = E(X) = \sum x_i \cdot p_i
$$

Also called the **expected value**. It's what you get on average if you play very often. Or, in the picture, the point where the bars balance.

**Example 2.** Three coins: $0 \cdot \frac 18 + 1 \cdot \frac 38 + 2 \cdot \frac 38 + 3 \cdot \frac 18 = 1.5$. Nobody's ever tossed one and a half heads. The expected value doesn't have to be a possible value.

**Example 3.** A lottery sells 1,000 tickets for 5 dollars. Prizes: one of 1,000, five of 100, twenty of 20. Average prize: $\frac{1000 + 500 + 400}{1000} = 1.90$. Your average winnings: $1.90 - 5 = -3.10$ per ticket. A game is called **fair** if it comes out as 0.

## The standard deviation

$$
\sigma^2 = \sum(x_i - \mu)^2p_i = \sum x_i^2p_i - \mu^2 \qquad \sigma = \sqrt{\sigma^2}
$$

"The mean of the squares minus the square of the mean." 

**Example 4.** Three coins: $\sum x^2p = \frac{0 + 3 + 12 + 9}{8} = 3$. $\sigma^2 = 3 - 2.25 = 0.75$, $\sigma = 0.87$.

**Example 5.** Two games. A: with a coin, you win or lose 1 dollar. B: you win or lose 1,000 dollars. Both have the mean 0, so both are fair. $\sigma_A = 1$, $\sigma_B = 1000$. With the second one, you don't sleep. The mean says what to expect, and $\sigma$ says how much you'll be shaken on the way.

**Example 6.** A fair die: $\mu = 3.5$, $\sigma^2 = \frac{91}{6} - 12.25 = 2.917$, $\sigma = 1.71$.

## Calculating with random variables

$$
E(aX + b) = a\,E(X) + b \qquad \sigma(aX + b) = |a| \cdot \sigma(X)
$$

**Example 7.** A player gets 10 dollars per point on the die and pays 30 to play: $10X - 30$: mean 5, $\sigma = 17.1$. The 30 doesn't change the deviation, it only shifts everything.

And for the sum of two: $E(X + Y) = E(X) + E(Y)$, **always**. $\sigma^2(X + Y) = \sigma^2(X) + \sigma^2(Y)$, if they're independent. The **variances** are added, not the deviations.

**Example 8.** Two dice: $\mu = 7$, $\sigma^2 = 5.83$, $\sigma = 2.42$. Not 3.42. High and low numbers partly make up for each other.

**Example 9.** That's how an insurance company lives. One customer costs 0 dollars with 99% and 50,000 with 1%: $\mu = 500$, $\sigma = 4{,}975$. For one single person, that's a gamble. With 10,000 customers: mean 5 million, $\sigma = 4975 \cdot \sqrt{10000} = 497{,}500$: only 10% of the mean. With a million, 1%. Many small chances together become nearly certain.

## Finding the unknown

**Example 10.**

| $x$ | 0 | 1 | 2 | 5 |
| --- | --- | --- | --- | --- |
| $p$ | 0.3 | $a$ | 0.25 | $b$ |

with $\mu = 1.4$. $a + b = 0.45$, $a + 0.5 + 5b = 1.4$: $4b = 0.45$: $b = 0.1125$, $a = 0.3375$.

**Example 11.** How much may a ticket cost for a fair game? You roll two dice, and get 20 dollars for a double six, 5 for any other double. $\frac{20 + 25}{36} = 1.25$ dollars.

**Example 12.** The game from the beginning: $\sum 2^n \cdot \frac{1}{2^n} = 1 + 1 + 1 + \dots = \infty$. But if the bank only has a million dollars, the series stops after about 20 tosses, and the game's worth about 21 dollars. So infinity was hiding in a promise that nobody can keep.

## Your turn

**What do the probabilities in a distribution add up to?** 1.

**What's the expected value?** The sum of each value times its probability, the average in the long run.

**When is a game fair?** When the expected profit is zero.

**What happens to $\sigma$ if every value is increased by 5?** Nothing.

**How do you get $\sigma$ for the sum of two independent variables?** Add the variances and take the root.

## What to take away

Each value times its probability, added up: that's the mean. The mean of the squares minus the square of the mean: that's the variance. The first one tells you what to expect, and the second how much it will vary.
