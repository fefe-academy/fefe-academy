---
title: "Discrete Random Variables and Expected Value"
level: 5
subject: maths
unit: "K"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Turn outcomes into numbers, and calculate what you get on average and how much it varies. Learn to judge games, insurance and decisions."
---
At the fair, a man has a wheel. You pay three dollars. With a bit of luck, you'll win ten. Is it a good deal? The man would say: "Many people have won here." That's true. He just doesn't mention that he drives a very nice car. There's a number that settles the matter, and it was the first thing that people wanted from probability when they invented it: how much do you get **on average**, if you play again and again?

## A number for every outcome

A **random variable** $X$ gives a number to each outcome. The list of values with their probabilities is its **distribution**.

**Example 1.** Two coins, $X$ = number of heads.

| $x$ | 0 | 1 | 2 |
| --- | --- | --- | --- |
| $P(X = x)$ | $\frac14$ | $\frac12$ | $\frac14$ |

The probabilities always add up to **1**. That's your check, and sometimes it gives you the missing number.

**Example 2.** $P(X = x) = kx$ for $x = 1, 2, 3, 4$: $10k = 1$: $k = 0.1$.

## The expected value

$$
\mu = E(X) = \sum x_i\,p_i
$$

Each value times its weight. It's the average in the long run, and the balance point of the bar chart.

**Example 3.** The wheel: 20% win \$10, 80% win nothing, and it costs \$3. Profit $X$: $7$ with 0.2, $-3$ with 0.8: $\mu = 1.4 - 2.4 = -1$. You lose a dollar per game. Not every time, but on average. After 300 games, you'll have paid him about \$300. A game is **fair** if $\mu = 0$; here the entry would have to be \$2.

![A wheel of fortune next to a seesaw with bars on it. The seesaw balances at the expected value, left of zero.](/figures/balancewheel.svg)

The expected value doesn't have to be possible. A die has $\mu = 3.5$, and nobody has ever rolled one.

## The spread

$$
\sigma^2 = \sum(x_i - \mu)^2p_i = E(X^2) - \mu^2, \qquad \sigma = \sqrt{\sigma^2}
$$

Take the second form. It's the average of the squares minus the square of the average.

**Example 4.** A die: $E(X^2) = \frac{1 + 4 + 9 + 16 + 25 + 36}6 = \frac{91}6$; $\sigma^2 = \frac{91}6 - \frac{49}4 = \frac{35}{12} = 2.92$; $\sigma = 1.71$.

**Example 5.** The wheel: $E(X^2) = 49\cdot0.2 + 9\cdot0.8 = 17$; $\sigma^2 = 16$; $\sigma = 4$. So one game can go this way or that. But with the number of games, the expected loss grows like $n$ and the spread only like $\sqrt n$. After 100 games: $-100 \pm 40$. After 10,000: $-10{,}000 \pm 400$. That's why he can afford the car.

## Rules

- $E(aX + b) = aE(X) + b$
- $\sigma(aX + b) = |a|\,\sigma(X)$: a constant that's added doesn't spread anything.
- $E(X + Y) = E(X) + E(Y)$, **always**, even if they depend on each other.
- $\sigma^2(X + Y) = \sigma^2(X) + \sigma^2(Y)$, only for **independent** ones.

**Example 6.** The sum of two dice: $\mu = 7$, $\sigma^2 = \frac{35}6$, $\sigma = 2.42$. You didn't need the table with the 36 cells.

**Example 7.** 10 hats are handed back at random. How many people get their own on average? Each has a chance of $\frac1{10}$, so $10\cdot\frac1{10} = 1$. With a thousand hats: also 1. They depend on each other in a complicated way, and the rule couldn't care less.

![A cloakroom with ten hats being handed out at random to ten guests. One of them is smiling, because it is the right hat.](/figures/hatreturn.svg)

## Decisions

**Example 8.** **Insurance.** A phone costs \$800. Within a year, it breaks with a probability of 6%. The insurance costs \$75. Expected damage: \$48. So you pay \$27 more on average. For a phone, it's probably not worth it. For a house, it is, although the company also earns on it, because you couldn't bear the loss. The expected value isn't everything.

**Example 9.** A baker sells 0, 1, 2 or 3 wedding cakes on a Saturday with 0.1, 0.3, 0.4 and 0.2. Each costs \$40 to bake and sells for \$100. How many should be ready?

- 1 cake: $0.9\cdot100 - 40 = 50$.
- 2 cakes: $(0.3\cdot1 + 0.6\cdot2)\cdot100 - 80 = 70$.
- 3 cakes: $(0.3 + 0.8 + 0.6)\cdot100 - 120 = 50$.

So two. He throws one away in 30% of the cases, and it's the right decision all the same.

**Example 10.** **Testing in groups.** 100 blood samples, each positive with 1%. Test one by one: 100 tests. Or mix ten at a time: 1 test if all are negative ($0.99^{10} = 0.904$), otherwise 11. Expected per group: $1 + 10\cdot0.0956 = 1.96$. Altogether 19.6 tests instead of 100. In the 1940s, that's how the army began to save money.

## Waiting

**Example 11.** How many times do you have to roll on average until the first six comes? Let $E$ be the number. One roll for sure, and with $\frac56$, you're at the start again: $E = 1 + \frac56E$: $E = 6$. In general $\frac1p$. To collect all six numbers, you need $\frac66 + \frac65 + \frac64 + \frac63 + \frac62 + \frac61 = 14.7$ rolls. People who collect stickers know this pain.

**Example 12.** **A strange game.** You toss a coin until heads comes. If it takes $n$ tosses, you get $2^n$ dollars. Expected: $\frac12\cdot2 + \frac14\cdot4 + \frac18\cdot8 + \dots = 1 + 1 + 1 + \dots = \infty$. Would you pay a thousand dollars to play? In three quarters of the cases, you get 4 or less. Daniel Bernoulli puzzled over that in St. Petersburg. His answer was that the second million isn't worth as much to you as the first.

## Your turn

**What do the probabilities in a distribution have to add up to?** To 1.

**When's a game fair?** When the expected profit is 0.

**What's the quick formula for the variance?** $E(X^2) - \mu^2$, the average of the squares minus the square of the average.

**What does adding 5 to all the values do to $\mu$ and $\sigma$?** $\mu$ grows by 5, and $\sigma$ stays the same.

**On average, how long do you wait for something with probability $\frac{1}{20}$?** 20 tries.

## What to take away

Value times probability, added up: that's the long-run average. The spread comes from the squares, and it tells you how wild the ride will be.
