---
title: "Limits at Infinity"
level: 4
subject: maths
unit: "H"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "For very large x, the fastest term wins and the rest is noise. Compare orders of growth, handle differences of roots and meet the number e again."
---
A new factory costs 2 million dollars, and each phone it makes costs 150 dollars more. What does a phone cost on average if you make a hundred? And a billion? In the first case it costs 20,150 dollars, and in the second, 150 dollars and a fraction of a cent. The average approaches 150. A **limit at infinity** describes where a function settles in the long run.

## Which term wins?

In $x^3 - 500x^2$, the second term looks frightening at $x = 10$. At $x = 10{,}000$ the first is $10^{12}$ and the second is $5 \times 10^{10}$, twenty times smaller. Sooner or later the highest power wins. So a polynomial behaves like its **leading term**:

$$
\lim_{x \to \infty}(-2x^3 + 900x^2 + 7) = \lim_{x \to \infty}(-2x^3) = -\infty
$$

For $x \to -\infty$, look at whether the exponent is even or odd: $-2(-\infty)^3 = +\infty$.

Different kinds of functions have an order too. From the slowest to the fastest:

$$
\ln x \ \ll \ \sqrt{x} \ \ll \ x \ \ll \ x^2 \ \ll \ x^{10} \ \ll \ e^x
$$

An exponential defeats any power. So $\lim_{x \to \infty}\frac{x^{10}}{e^x} = 0$, even though at $x = 10$ the power is still winning.

## How do you solve a quotient of polynomials?

You get $\frac{\infty}{\infty}$, an indeterminate form. Divide everything by the highest power of the denominator, or simply compare the leading terms.

| Degrees | Limit | Example |
| --- | --- | --- |
| top smaller | 0 | $\dfrac{5x + 1}{x^2 - 3} \to 0$ |
| equal | quotient of the leading coefficients | $\dfrac{6x^2 - x}{2x^2 + 9} \to 3$ |
| top larger | $\pm\infty$ | $\dfrac{x^3}{1 - x} \to -\infty$ |

Roots follow the same rule, if you count $\sqrt{x^2}$ as a first degree. $\lim_{x \to \infty}\dfrac{\sqrt{9x^2 + x}}{x + 5} = \dfrac{3}{1} = 3$.

### What changes when $x$ goes to minus infinity?

The root. $\sqrt{x^2}$ is $|x|$, and for negative $x$ it equals $-x$. So the same quotient has the limit $-3$ on that side. To avoid mistakes, replace $x$ with $-t$ and let $t$ go to $+\infty$.

## How do you solve infinity minus infinity?

If the orders are different, the fastest wins: $x^2 - \sqrt{x} \to \infty$. If they are equal, work a little.

**With roots, use the conjugate.**

$$
\lim_{x \to \infty}\left(\sqrt{x^2 + 6x} - x\right) = \lim_{x \to \infty}\frac{x^2 + 6x - x^2}{\sqrt{x^2 + 6x} + x} = \lim_{x \to \infty}\frac{6x}{\sqrt{x^2 + 6x} + x} = \frac{6}{1 + 1} = 3
$$

**With fractions, add them.**

$$
\frac{x^2}{x + 1} - \frac{x^2}{x - 1} = \frac{x^2(x - 1) - x^2(x + 1)}{x^2 - 1} = \frac{-2x^2}{x^2 - 1} \ \rightarrow \ -2
$$

## Where does the number $e$ come from?

Put 1 dollar in an account that pays 100% a year. If the interest is added once, you end with 2 dollars. If it is added in $n$ parts, you end with $\left(1 + \frac{1}{n}\right)^n$. With monthly payments it is 2.613, daily 2.715, and each second 2.71828. It doesn't grow forever. It approaches $e$:

$$
\lim_{x \to \infty}\left(1 + \frac{1}{x}\right)^x = e = 2.71828\ldots
$$

It is the indeterminate form $1^\infty$. The base goes to 1 and the exponent to infinity, and neither wins.

### How do you solve any limit of that type?

If $f \to 1$ and $g \to \infty$, there is a direct formula:

$$
\lim f^{\,g} = e^{\lim g(f - 1)}
$$

Calculate $\lim_{x \to \infty}\left(\dfrac{x + 3}{x - 1}\right)^{2x}$. The base goes to 1. The exponent of $e$ is

$$
2x\left(\frac{x + 3}{x - 1} - 1\right) = 2x \times \frac{4}{x - 1} = \frac{8x}{x - 1} \ \rightarrow \ 8
$$

The limit is $e^8$. Before you use the formula, check that the base really goes to 1. If it went to 2, the limit would be infinite, and if it went to $\frac{1}{2}$, zero.

## Your turn

**What is $\lim_{x \to \infty}\frac{4x^3 - x}{8x^3 + 100}$?** The degrees are equal, so the limit is the quotient of the leading coefficients: $\frac{4}{8} = \frac{1}{2}$.

**Which grows faster in the long run, $x^{100}$ or $1.01^x$?** The exponential, although it takes a very long time to overtake the power. An exponential with a base larger than 1 defeats every power.

**Why isn't $\sqrt{x^2 + 6x} - x$ zero in the limit?** Both parts grow at almost the same pace, but the first keeps an advantage that approaches 3. The conjugate brings it to light.

**What is $\lim_{x \to -\infty}\frac{\sqrt{4x^2 + 1}}{x}$?** For negative $x$ the root behaves like $-2x$, so the limit is $-2$.

**When can you use the formula with the number $e$?** Only for the form $1^\infty$, when the base approaches 1 and the exponent grows without limit. With another base the result is zero or infinity.

## What to take away

At infinity only the fastest term counts. Logarithms lose to powers and powers lose to exponentials. For a quotient of polynomials, compare the degrees. A difference of similar roots needs the conjugate, and a difference of fractions needs a common denominator. The form $1^\infty$ leads to a power of $e$. For minus infinity, watch the sign of the roots.
