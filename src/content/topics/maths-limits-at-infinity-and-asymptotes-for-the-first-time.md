---
title: "Limits at Infinity and Asymptotes for the First Time"
level: 3
subject: maths
unit: "I"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "What does a function do in the long run? Compare the strongest terms on top and below, and you can see where the graph is heading without plotting a single point."
---
A company prints a magazine. The first copy costs 20,000, because somebody has to write it. Every further copy costs just 1.50. So what does one copy cost on average? With ten copies, 2,001.50. With a thousand, 21.50. With a million, 1.52. It'll never get down to 1.50, but it comes as close as you like. That's a limit, only that now, it's $x$ that goes away, farther and farther.

## Three kinds of endings

$\lim_{x \to \infty} f(x)$ asks what the values do when $x$ gets larger than every number.

- They head for a **number**: $\frac 1x \to 0$.
- They grow without bound: $x^2 \to \infty$.
- They can't decide: $\sin x$ goes up and down forever. No limit.

**Example 1.** $\frac{1}{x}$, $\frac{5}{x^2}$, $\frac{-300}{x^3}$: all go to **zero**. A fixed number divided by something gigantic is almost nothing. That's the brick from which everything else is built.

## Polynomials: only the strongest counts

**Example 2.** $x^3 - 100x^2 - 5000$ for $x \to \infty$. For $x = 10$, it's $-14{,}000$. It doesn't look like infinity. But for $x = 1000$: $10^9 - 10^8 - 5000$, about 900 million. In the long run, the highest power always wins. So it goes to $+\infty$.

| Leading term | $x \to +\infty$ | $x \to -\infty$ |
| --- | --- | --- |
| $x^2$, even, plus | $+\infty$ | $+\infty$ |
| $x^3$, odd, plus | $+\infty$ | $-\infty$ |
| $-x^2$, even, minus | $-\infty$ | $-\infty$ |
| $-x^3$, odd, minus | $-\infty$ | $+\infty$ |

## Fractions: top against bottom

Divide the top and the bottom by the highest power in the **denominator**.

**Example 3.** $\frac{3x^2 - 5x + 1}{2x^2 + 7}$: divide by $x^2$: $\frac{3 - \frac 5x + \frac{1}{x^2}}{2 + \frac{7}{x^2}} \to \frac 32$. All the little fractions disappear.

You don't have to write all that every time. Just compare the degrees:

| Degrees | Limit |
| --- | --- |
| top is smaller | 0 |
| equal | the ratio of the leading coefficients |
| top is larger | $\pm\infty$ |

**Example 4.** $\frac{100x}{x^2 + 1} \to 0$. At $x = 10$, it's 9.9, but at $x = 10{,}000$, it's 0.01. And $\frac{x^3}{50x^2 + 1} \to \infty$, although it starts so slowly.

**Example 5.** $\frac{4x - 1}{\sqrt{x^2 + 9}}$: for large positive $x$, the root's almost $x$. So the limit's 4. But for $x \to -\infty$, the root's almost $-x$, because a root's positive. So there, it's $-4$.

## Asymptotes

An **asymptote** is a line that the graph comes closer and closer to.

![The graph of 2x plus 1 over x minus 1 with its vertical asymptote at x equals 1 and its horizontal asymptote at y equals 2, both dashed.](/figures/asymptwo.svg)

- **Horizontal**: if $\lim_{x \to \pm\infty} f(x) = L$, then $y = L$.
- **Vertical**: where the denominator's zero and the numerator isn't, $x = a$.
- **Slant**: if the degree on top is exactly one more. Then divide.

**Example 6.** $f(x) = \frac{2x + 1}{x - 1}$. Vertical: $x = 1$. Horizontal: $y = 2$. Is it above or below it? Write $f(x) = 2 + \frac{3}{x - 1}$. For large $x$, the rest is positive, so it's above. On the left, it's below.

**Example 7.** $f(x) = \frac{x^2 + 1}{x}= x + \frac 1x$. For large $x$, the $\frac 1x$ vanishes, and the graph hugs the line $y = x$. That's a slant asymptote.

**Example 8.** $\frac{x^2 - 1}{x - 1}$ has **no** vertical asymptote at 1, since the top's zero there, too. It's only a hole. So factor first.

Can a graph cross its asymptote? A vertical one, never. But a horizontal one, yes. It only tells you about the far end. $\frac{x}{x^2 + 1}$ has $y = 0$ as an asymptote, and it crosses it right at the origin.

## Exponentials and the real world

**Example 9.** $2^{x} \to \infty$ for $x \to \infty$, and $\to 0$ for $x \to -\infty$. An exponential beats every power: $\frac{x^{10}}{2^x} \to 0$. At $x = 10$, it's ten million, but at $x = 100$, it's nearly nothing. It just needs a little patience.

**Example 10.** A cup of tea in a room at 21 °C: $T = 21 + 65 \cdot 0.95^t$. The limit's 21. The tea gets as cold as the room, but never colder. In biology, a pond can only feed so many fish. In pharmacy, a medicine that you take every day levels off in your blood. An asymptote often tells you what nature allows.

## Your turn

**What's $\lim_{x \to \infty}\frac{7}{x^2}$?** 0. A fixed number divided by something gigantic.

**What's $\lim_{x \to \infty}\frac{5x^2 + 1}{x^2 - 3}$?** 5, the ratio of the leading coefficients.

**What does $-2x^3$ do for $x \to -\infty$?** It goes to $+\infty$, because minus times minus is plus.

**Where's the vertical asymptote of $\frac{x}{x + 6}$?** At $x = -6$.

**Can a graph cross its horizontal asymptote?** Yes. The asymptote only says what happens very far out.

## What to take away

Far out, only the strongest terms count. Compare the degrees of the top and the bottom, and you get the limit and the horizontal asymptote. Zeros of the denominator give the vertical ones.
