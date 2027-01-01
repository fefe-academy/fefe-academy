---
title: "Proof by Induction"
level: 4
subject: maths
unit: "A"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "How do you prove something for infinitely many numbers at once? Knock over the first domino, and show that each one knocks over the next."
---
$n^2 + n + 41$. For $n = 0$, that's 41, a prime. For $n = 1$: 43, prime. Then 47, 53, 61, 71… You can test 39 of them, and every single one's a prime number. Anybody would believe it by now. And then $n = 40$: $1681 = 41^2$. So testing isn't proving. But you can't test infinitely many numbers, either. What else could you do?

## The dominoes

Put up an endless row of dominoes. To know that **all** of them will fall, you don't have to watch. You only need two things:

1. The **first** one falls.
2. **If** any one of them falls, **then** the next one falls, too.

![A row of dominoes. The first one is being pushed, and an arrow shows that number k knocks over number k plus 1.](/figures/dominoes.svg)

That's the **principle of induction**. For a statement $P(n)$:
- **Base case**: show that $P(1)$ is true.
- **Induction step**: assume that $P(k)$ is true (the **hypothesis**), and use it to show $P(k + 1)$.

Then $P(n)$ is true for every $n \ge 1$.

**Example 1.** $1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}$.
- *Base*: $n = 1$: $1 = \frac{1 \cdot 2}{2}$. True.
- *Step*: suppose it's true for $k$. Then

$$
\underbrace{1 + 2 + \dots + k}_{\frac{k(k + 1)}{2}} + (k + 1) = (k + 1)\left(\frac k2 + 1\right) = \frac{(k + 1)(k + 2)}{2}
$$

That's the formula for $k + 1$. Done, for all the numbers in the world.

Many people feel cheated here. "You've assumed what you want to prove!" No. You've assumed it for **one** $k$, and shown that it's passed on to the next. Without the base case, the whole thing would only be a rumor.

**Example 2.** What happens without a base? "$n = n + 1$ for all $n$." Step: if $k = k + 1$, add 1 on both sides: $k + 1 = k + 2$. The step works perfectly! But the first domino never falls.

## Sums

**Example 3.** $1 + 3 + 5 + \dots + (2n - 1) = n^2$.
- *Base*: $1 = 1^2$.
- *Step*: $k^2 + (2k + 1) = (k + 1)^2$. 

![A square made of L-shaped layers with 1, 3, 5 and 7 small squares. Each new layer turns the square into the next bigger one.](/figures/oddsquare.svg)

**Example 4.** $1^2 + 2^2 + \dots + n^2 = \frac{n(n + 1)(2n + 1)}{6}$.
- *Base*: $1 = \frac{1 \cdot 2 \cdot 3}{6}$.
- *Step*: $\frac{k(k + 1)(2k + 1)}{6} + (k + 1)^2 = \frac{(k + 1)\left[2k^2 + k + 6k + 6\right]}{6} = \frac{(k + 1)(k + 2)(2k + 3)}{6}$. Right.

A hint: factor out $(k + 1)$ right away. And write down the **goal**, what it should look like for $k + 1$, before you start to calculate. Then you know where you're going.

## Divisibility

**Example 5.** $7^n - 1$ is divisible by 6 for every $n$.
- *Base*: $7 - 1 = 6$.
- *Step*: $7^{k + 1} - 1 = 7 \cdot 7^k - 1 = 7(7^k - 1) + 6$. The first part's divisible by 6 by the hypothesis, and the 6 is, too.

**Example 6.** $n^3 - n$ is divisible by 3. *Base*: 0. *Step*: $(k + 1)^3 - (k + 1) = k^3 - k + 3k^2 + 3k$. Again, the old one plus something divisible by 3. Always make the old expression turn up inside the new one. That's the whole art.

## Inequalities

**Example 7.** $2^n > n^2$ for $n \ge 5$. For $n = 2, 3, 4$, it's false! So here, the base is 5: $32 > 25$.
*Step*: $2^{k + 1} = 2 \cdot 2^k > 2k^2$. Is $2k^2 \ge (k + 1)^2$? That's $k^2 - 2k - 1 \ge 0$, and it's true from $k = 3$ on. Done. The first domino doesn't have to be number 1.

**Example 8.** Bernoulli's inequality: $(1 + x)^n \ge 1 + nx$ for $x > -1$. *Base*: equal. *Step*: $(1 + x)^{k + 1} \ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2 \ge 1 + (k + 1)x$. Because $1 + x > 0$, you may multiply by it.

## Things you can't calculate

**Example 9.** $n$ straight lines in a plane, no two of them parallel, and never three through one point. Into how many regions do they divide it? 2, 4, 7, 11… Claim: $\frac{n^2 + n + 2}{2}$. *Base*: $\frac 42 = 2$. *Step*: the new line crosses the $k$ old ones, so it runs through $k + 1$ regions and cuts each of them into two. So $k + 1$ are added: $\frac{k^2 + k + 2}{2} + k + 1 = \frac{(k + 1)^2 + (k + 1) + 2}{2}$.

**Example 10.** A false proof: "All horses have the same color." One horse: clear. Step: take $k + 1$ horses. Without the last one, there are $k$, all the same color. Without the first one, also. So all of them are. Where's the mistake? From 1 to 2! With two horses, the two groups don't have anybody in common. One single broken step, and the whole row stays standing.

## Your turn

**What are the two parts of a proof by induction?** The base case and the step from $k$ to $k + 1$.

**What's the induction hypothesis?** The assumption that the statement is true for some $k$.

**Does the base case always have to be $n = 1$?** No. It's the first number for which the statement is supposed to be true.

**Why isn't it enough to test a hundred cases?** Because number 101 can be an exception, as with $n^2 + n + 41$ at 40.

**What do you write down before you begin the step?** The goal: the statement with $k + 1$ instead of $k$.

## What to take away

Knock over the first domino, then show that each one knocks over the next. In the step, make the old case turn up inside the new one, and use the hypothesis there.
