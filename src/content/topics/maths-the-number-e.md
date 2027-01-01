---
title: "The Number e"
level: 4
subject: maths
unit: "A"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Interest that is paid every second, a limit that won't be 1, and the one number whose growth is equal to itself. Meet e, from three sides."
---
In 1683, Jacob Bernoulli asked a question about money. A very generous bank pays you 100% a year. So from 1 dollar, you get 2. But what if it pays 50% twice a year? Then you've got 2.25, because the interest earns interest. Every month? 2.61. Every day? 2.7146. Every second? Will you be rich? No. Something stops you, at 2.718281828… And nobody had ordered that number.

## The limit

$$
e = \lim_{n \to \infty}\left(1 + \frac 1n\right)^n = 2.718281828459\dots
$$

Here, two forces are pulling. The base comes closer and closer to 1, and 1 to any power is 1. But the exponent grows without end, and that would make anything larger than 1 explode. Neither of the two wins. So $1^\infty$ isn't 1. It's an **indeterminate form**.

| $n$ | $\left(1 + \frac 1n\right)^n$ |
| --- | --- |
| 1 | 2 |
| 10 | 2.5937 |
| 100 | 2.7048 |
| 1,000 | 2.7169 |
| 1,000,000 | 2.71828 |

**Why is there a limit?** With the binomial theorem, $\left(1 + \frac 1n\right)^n = 1 + 1 + \frac{1}{2!}\left(1 - \frac 1n\right) + \frac{1}{3!}\left(1 - \frac 1n\right)\left(1 - \frac 2n\right) + \dots$ If $n$ gets larger, each of these terms gets larger, and there are more of them. So the sequence **increases**. And it stays below $1 + 1 + \frac 12 + \frac 14 + \frac 18 + \dots = 3$. Increasing and bounded: so there's a limit, between 2 and 3.

Let $n$ go to infinity in the formula above, and you get a much better way to calculate it:

$$
e = 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \frac{1}{4!} + \dots
$$

**Example 1.** Up to $\frac{1}{6!}$: $1 + 1 + 0.5 + 0.1667 + 0.0417 + 0.0083 + 0.0014 = 2.7181$. After seven terms, three decimals are right. With the limit, you'd have needed $n$ over a thousand.

## The pattern

If the base has $\frac{1}{\text{something}}$, the exponent has to have the **same** something.

$$
\lim_{x \to \infty}\left(1 + \frac kx\right)^x = e^k
$$

**Example 2.** $\left(1 + \frac 3n\right)^n \to e^3 = 20.09$. And $\left(1 - \frac 1n\right)^n \to e^{-1} = 0.368$.

**Example 3.** $\left(1 + \frac{1}{2n}\right)^{6n} = \left[\left(1 + \frac{1}{2n}\right)^{2n}\right]^3 \to e^3$. Build what you need, and repair it with an exponent outside.

**Example 4.** $\left(\frac{n + 5}{n + 1}\right)^n = \left(1 + \frac{4}{n + 1}\right)^n \to e^4$. Write the base as one plus something small.

## Interest without a break

With the rate $r$ and $n$ payments a year, you've got $C\left(1 + \frac rn\right)^{nt}$ after $t$ years. For $n \to \infty$:

$$
C(t) = C_0 \cdot e^{rt}
$$

**Example 5.** 1,000 at 5% for 10 years. Once a year: 1,628.89. Every month: 1,647.01. Without a break: $1000e^{0.5} = 1{,}648.72$. So the difference between "every month" and "every moment" is 1.71. A bank that advertises with it is hoping that you won't calculate.

**Example 6.** How long until it doubles? $e^{rt} = 2$: $t = \frac{\ln 2}{r} = \frac{0.693}{r}$. At 5%: 13.9 years. That's where the rule with 70 comes from: 70 divided by the percentage.

## The one that grows like itself

**Example 7.** Look at the curves $y = 2^x$, $y = e^x$ and $y = 3^x$ at $x = 0$. They all go through 1. Their slopes there are 0.693, **1** and 1.099.

![Three exponential curves through the point 0 1. At this point, the curve of e to the x has a slope of exactly 1, the one of 2 to the x is flatter and the one of 3 to the x is steeper.](/figures/slopeone.svg)

So $e$ is the base that starts with slope 1. From this, it follows that $e^x$ has at **every** point a slope that's as large as its height. At height 5, the slope's 5. A population, a loan, an atom, a cup of coffee: wherever something grows or shrinks in proportion to how much of it there is, an $e$ turns up all by itself.

## The natural logarithm

$\ln x = \log_e x$: $\ln e = 1$, $\ln 1 = 0$, $e^{\ln x} = x$.

**Example 8.** You can write every exponential with $e$: $2^x = e^{x\ln 2} = e^{0.693x}$. And $500 \cdot 1.04^t = 500e^{0.0392t}$.

**Example 9.** Solve $3e^{2x} - 7 = 11$: $e^{2x} = 6$, $2x = \ln 6$, $x = 0.896$.

**Example 10.** At a party, $n$ guests throw their hats into a pile, and everybody takes one at random. What's the chance that nobody gets their own? For $n = 4$, $\frac{9}{24} = 0.375$. For 10 guests or for a million: $\frac 1e = 0.368$. Nothing's growing there, and there aren't any interest rates, but the $e$'s there. Irrational, like $\pi$, and just as good at turning up uninvited.

## Your turn

**What's $\lim\left(1 + \frac 1n\right)^n$?** The number $e$, about 2.718.

**Why isn't $1^\infty$ simply 1?** Because the base is only heading for 1, while the exponent grows, and neither of them wins.

**What's $\lim\left(1 + \frac 2n\right)^n$?** $e^2$.

**What's special about the slope of $y = e^x$?** At every point, it's as large as the height of the curve.

**What's $\ln e^5$?** 5.

## What to take away

e is what's left of 1 dollar at 100%, paid without a break. The pattern is (1 + 1/something) to the same something. And e to the x is the curve whose slope is always its own height.
