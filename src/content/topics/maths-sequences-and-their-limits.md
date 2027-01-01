---
title: "Sequences and Their Limits"
level: 4
subject: maths
unit: "A"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Where is an endless list of numbers heading? Learn to find limits of sequences, what the definition really demands, and when a sequence has to have one."
---
You take a medicine, 100 mg every evening. During the day, your body gets rid of 40% of everything that's there. After the first evening, 100. After the second, $60 + 100 = 160$. Then 196, 217.6, 230.6… It keeps going up. Will it be dangerous at some point? If you look at the steps, they get smaller and smaller. There seems to be a ceiling up there. Where is it?

## A list with a rule

A **sequence** gives every natural number $n$ a term $a_n$. You can define it directly, $a_n = \frac{n}{n + 1}$, or step by step, $a_{n + 1} = 0.6a_n + 100$, $a_1 = 100$.

- **increasing** if $a_{n + 1} \ge a_n$ always, decreasing the other way around
- **bounded** if all its terms stay between two fixed numbers

**Example 1.** $a_n = \frac{n}{n + 1}$: $a_{n + 1} - a_n = \frac{n + 1}{n + 2} - \frac{n}{n + 1} = \frac{1}{(n + 1)(n + 2)} > 0$. So it increases, and it's bounded by 1.

## The limit

$\lim a_n = L$ means: however small a distance $\varepsilon > 0$ somebody gives you, from some term on, **all** of the terms are closer to $L$ than that. 

![The terms of a sequence as dots. Around the limit L, there is a narrow band, and from some number N on, all of the dots stay inside it.](/figures/epsband.svg)

**Example 2.** $a_n = \frac{n}{n + 1}$ has the limit 1. From which term on is the distance less than 0.001? $1 - \frac{n}{n + 1} = \frac{1}{n + 1} < 0.001$, $n > 999$. And for 0.000001, you need a million. But you can always name a place. That's what the definition demands.

**Example 3.** $b_n = (-1)^n$: $-1, 1, -1, 1$. No limit. It's bounded, but it can't decide. And $c_n = n^2$ goes to $+\infty$. A sequence with a finite limit is called **convergent**.

## How to find it

| Sequence | Limit |
| --- | --- |
| $\frac 1n$, $\frac{1}{n^2}$, $\frac{1}{\sqrt n}$ | 0 |
| $q^n$ with $\lvert q\rvert < 1$ | 0 |
| $q^n$ with $q > 1$ | $+\infty$ |
| $\sqrt[n]{a}$ with $a > 0$ | 1 |

**Example 4.** $\frac{3n^2 - n}{2n^2 + 5} = \frac{3 - \frac 1n}{2 + \frac{5}{n^2}} \to \frac 32$. Divide by the highest power.

**Example 5.** $\sqrt{n^2 + 4n} - n$ looks like $\infty - \infty$. Use the conjugate: $\frac{4n}{\sqrt{n^2 + 4n} + n} = \frac{4}{\sqrt{1 + \frac 4n} + 1} \to 2$.

**Example 6.** $\frac{5^n - 3^n}{5^{n + 1} + 2^n}$: divide by $5^n$: $\frac{1 - 0.6^n}{5 + 0.4^n} \to \frac 15$.

**Example 7.** $\frac{\sin n}{n}$: the numerator jumps around, but always between $-1$ and 1. So $-\frac 1n \le \frac{\sin n}{n} \le \frac 1n$, and both sides go to 0. Whatever's squeezed between them has to go there, too. That's the **squeeze theorem**.

## Who's faster?

$$
\log n \ll n \ll n^2 \ll 2^n \ll n! \ll n^n
$$

**Example 8.** $\frac{n^{2}}{2^n} \to 0$: for $n = 10$, it's 0.098, and for $n = 30$, 0.0000008. And $\frac{2^n}{n!} \to 0$, since each new factor is $\frac 2n$, which gets smaller and smaller.

## When you can't see the limit

**Theorem.** A sequence that's increasing and bounded above is convergent. Its limit's the supremum of its terms. Without the completeness of the real numbers, that'd be wrong.

**Example 9.** The medicine: $a_{n + 1} = 0.6a_n + 100$. First, it's bounded by 250: if $a_n < 250$, then $a_{n + 1} < 150 + 100 = 250$. Second, it increases: $a_{n + 1} - a_n = 100 - 0.4a_n > 0$, as long as $a_n < 250$. So there's a limit $L$. And it must satisfy $L = 0.6L + 100$, so $L = 250$ mg. That's the ceiling.

![The amount of medicine after each evening as rising steps that come closer and closer to the dashed line at 250 milligrams.](/figures/medsteps.svg)

**Example 10.** But watch out. $a_{n + 1} = 2a_n + 1$ with $a_1 = 1$ would give $L = -1$. Nonsense, since the sequence grows forever. So you may only write $L = \dots$ **after** you know that there's a limit.

**Example 11.** $a_1 = 2$, $a_{n + 1} = \frac 12\left(a_n + \frac{2}{a_n}\right)$: 2, 1.5, 1.4167, 1.41422. $L = \frac 12\left(L + \frac 2L\right)$ gives $L^2 = 2$. After four steps, you've got $\sqrt 2$ to five decimals. People in Babylon already calculated like this.

**Example 12.** $a_n = \frac{2^n}{n!}$: the quotient of two neighbors is $\frac{a_{n + 1}}{a_n} = \frac{2}{n + 1}$, and that's less than 1 from $n = 2$ on. So it decreases, and it's bounded below by 0. For $L$: $a_{n + 1} = \frac{2}{n + 1}a_n$, so $L = 0 \cdot L = 0$. If a sequence has powers and factorials, look at the quotient instead of the difference.

## Your turn

**What does it mean that a sequence converges to 5?** For every small distance, from some term on, all the terms are closer to 5 than that.

**What's the limit of $\frac{4n - 1}{2n + 7}$?** 2.

**Does every bounded sequence have a limit?** No. $(-1)^n$ is bounded and has none.

**What's the limit of $0.99^n$?** 0, because 0.99 is less than 1.

**Which condition guarantees a limit for an increasing sequence?** That it's bounded above.

## What to take away

Divide by the strongest term, use the conjugate for differences of roots, or squeeze. If a sequence rises and is bounded, it has a limit, and then you can find it from its own rule.
