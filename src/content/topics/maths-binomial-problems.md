---
title: "Binomial Problems"
level: 5
subject: maths
unit: "K"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Exactly, at most, at least, between: learn to translate the words, to find n or p from a condition, and to know when the binomial distribution doesn't fit."
---
A basketball player hits 80% of her free throws. She gets ten of them. Will she hit eight? The reporter writes the next day, "She was below her usual form: only seven." But seven or fewer happens in every third game. It's nothing but the usual wobble of chance. Whoever knows the binomial distribution writes better sports reports. Or at least shorter ones.

## Does it fit?

$X \sim B(n, p)$ counts successes. Four conditions:

1. a **fixed** number $n$ of tries;
2. each of them has only **two** outcomes;
3. always the **same** $p$;
4. **independent** of each other.

$$
P(X = k) = \binom nkp^kq^{n-k}, \qquad \mu = np, \qquad \sigma = \sqrt{npq}
$$

**Example 1.** Fits: 20 rolls, number of sixes. Doesn't fit: 5 cards from a deck, number of aces (the deck changes). Doesn't fit: rolling until the first six comes (no fixed $n$). Nearly fits: 50 people out of a city of a million. If the group's much bigger than the sample, drawing without putting back is almost the same.

![A basketball hoop with ten balls in the air, and below it a bar chart of the number of hits with its peak at eight.](/figures/freethrows.svg)

## Translating the words

For $n = 10$:

| Words | Symbols | Calculation |
| --- | --- | --- |
| exactly 3 | $P(X = 3)$ | one term |
| at most 2 | $P(X \le 2)$ | $0, 1, 2$ |
| fewer than 2 | $P(X \le 1)$ | $0, 1$ |
| at least 1 | $P(X \ge 1)$ | $1 - P(0)$ |
| at least 8 | $P(X \ge 8)$ | $8, 9, 10$ |
| more than 8 | $P(X \ge 9)$ | $9, 10$ |
| between 3 and 5 | $P(3 \le X \le 5)$ | $3, 4, 5$ |

**Example 2.** The free throws, $B(10, 0.8)$: exactly 8: $45\cdot0.8^8\cdot0.2^2 = 0.302$. At least 8: $0.302 + 0.268 + 0.107 = 0.678$. So at most 7: 0.322. There's the third.

**Example 3.** $\mu = 8$, $\sigma = \sqrt{1.6} = 1.26$. So 7 isn't even one standard deviation below the average.

## Working backward

**Example 4.** **Find $n$.** Each seed sprouts with 70%. How many do you need so that at least one sprouts with 99.9%? $1 - 0.3^n \ge 0.999$: $n \ge \frac{\ln0.001}{\ln0.3} = 5.74$: 6.

**Example 5.** **Find $p$.** In 5 tries, there's at least one success with 0.9. $1 - q^5 = 0.9$: $q = \sqrt[5]{0.1} = 0.631$: $p = 0.369$.

**Example 6.** **From $\mu$ and $\sigma$.** $np = 12$, $npq = 3$: divide: $q = \frac14$, $p = \frac34$, $n = 16$. If you get $q > 1$, somebody has made a mistake: the variance can't be larger than the mean.

## The most likely number

**Example 7.** Which result is the most likely one? Compare neighbors: $\frac{P(k + 1)}{P(k)} = \frac{n - k}{k + 1}\cdot\frac pq$. As long as it's greater than 1, it goes up. The peak is the whole number in $[np - q,\; np + p]$. For $B(10, 0.8)$: from 7.8 to 8.8: 8. For $B(9, 0.5)$: from 4 to 5: both are equally likely.

## In two steps

**Example 8.** A box contains 12 eggs, and each one is cracked with 3%. A box is rejected if there are 2 or more. $P(0) = 0.97^{12} = 0.694$, $P(1) = 12\cdot0.03\cdot0.97^{11} = 0.257$; rejected: 0.0486. Now a restaurant buys 10 boxes. At most one rejected? $B(10, 0.0486)$: $0.9514^{10} + 10\cdot0.0486\cdot0.9514^9 = 0.608 + 0.310 = 0.918$. The result of the first binomial becomes the $p$ of the second one.

![Cartons with twelve eggs each, some with a cracked one. Ten cartons on a pallet, and one of them has a red cross.](/figures/eggboxes.svg)

**Example 9.** An airline sells 84 tickets for 80 seats, because 7% don't show up. Will there be enough seats? Count the ones who **don't** come: $B(84, 0.07)$. Too many passengers if at most 3 stay away: $P(0) + \dots + P(3)$: $0.00225 + 0.0142 + 0.0444 + 0.0914 = 0.152$. In 15% of the flights, somebody gets a voucher and a bad mood. Choose the rarer event, then you've got fewer terms.

## With many tries

If $np$ and $nq$ are both at least 5, use the normal distribution $N(np, \sqrt{npq})$, with the half-step correction.

**Example 10.** 400 coins, at least 220 heads? $\mu = 200$, $\sigma = 10$: $P(X \ge 219.5) = P(Z \ge 1.95) = 0.0256$. So if somebody gets 220 heads, you may start to look at the coin.

**Example 11.** And with a tiny $p$? In a book of 1,000 pages, each page has a misprint with a probability of 0.002: $n = 1000$, $p = 0.002$: $\mu = 2$: the normal one doesn't fit. $P(0) = 0.998^{1000} = 0.135 \approx e^{-2}$. For rare events, $P(k) \approx e^{-\mu}\frac{\mu^k}{k!}$, Poisson's formula. It was used to study how many soldiers were kicked by horses.

## Could it be chance?

**Example 12.** A friend says she can taste if the milk was poured first. In 8 cups, she's right 7 times. By pure guessing: $P(X \ge 7) = \frac{8 + 1}{256} = 3.5\%$. Not impossible, but rare enough to take her seriously. All of statistics is built on this way of thinking: assume that it was only chance, and ask how surprised you'd have to be.

## Your turn

**Which four conditions does a binomial distribution need?** A fixed number of tries, two outcomes, always the same $p$, and independence.

**How do you calculate "at least one"?** $1 - q^n$.

**$\mu = 6$ and $\sigma^2 = 4.8$. What's $p$?** $q = \frac{4.8}{6} = 0.8$, so $p = 0.2$.

**What's the difference between "fewer than 4" and "at most 4"?** Fewer than 4 goes up to 3, at most 4 includes the 4.

**When can you use the normal distribution instead?** When $np$ and $nq$ are both at least 5.

## What to take away

Check the four conditions, translate the words carefully, and take the shorter side. For n or p, write the condition as an equation and use logarithms or roots.
