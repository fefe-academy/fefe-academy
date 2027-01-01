---
title: "The Integral as a Function: The Fundamental Theorem"
level: 5
subject: maths
unit: "G"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "If the upper limit moves, the area becomes a function, and its derivative is the curve itself. Learn to differentiate integrals, even with complicated limits."
---
Turn on a tap over an empty bathtub. The amount of water in the tub grows, and how fast does it grow? At exactly the speed at which it's coming out of the tap at that moment. That sounds so obvious that you might miss what's hidden in it. The tub's an integral. The tap's a derivative. And the sentence you've just nodded at is the most important theorem in all of calculus.

## An area that grows

Take a continuous $f$, and let the right edge move:

$$
F(x) = \int_a^xf(t)\,dt
$$

This is a function of $x$. The $t$ inside is only a helper that runs from $a$ to $x$. That's why it has to have another name.

**Fundamental theorem of calculus:**

$$
F'(x) = f(x)
$$

![On the left a tap above a bathtub. On the right a curve with the area under it growing as its right edge moves, with a thin new strip in a brighter color.](/figures/tubtap.svg)

**Why?** Move the edge by $h$. The new strip has the area $F(x + h) - F(x)$. By the mean value theorem, it equals $f(c)\cdot h$ for a $c$ between $x$ and $x + h$. Divide by $h$: $f(c)$. Let $h$ go to zero: $c$ is squeezed toward $x$, and $f(c) \to f(x)$, since $f$ is continuous. That's all.

**Example 1.** $F(x) = \displaystyle\int_2^x\sqrt{1 + t^3}\,dt$. $F'(x) = \sqrt{1 + x^3}$, $F(2) = 0$, $F'(2) = 3$. Nobody can write down $F$ itself with known functions. But you know its derivative, and you don't need any more than that.

So every continuous function **has** an antiderivative, even if it can't be written down. And Barrow's rule follows from this: $\int_a^xf$ and any other antiderivative $G$ differ by a constant, which is $-G(a)$.

## When the limit is a function

If the upper limit is $g(x)$, it's a chain: the outside is $F$, the inside is $g$.

$$
\left(\int_a^{g(x)}f(t)\,dt\right)' = f(g(x))\cdot g'(x)
$$

**Example 2.** $F(x) = \displaystyle\int_0^{x^2}e^{-t^2}\,dt$: $F'(x) = e^{-x^4}\cdot2x$.

**Example 3.** $F(x) = \displaystyle\int_1^{\sin x}\frac{dt}{1 + t^4}$: $F'(x) = \dfrac{\cos x}{1 + \sin^4x}$.

And if both move, take one minus the other:

$$
\left(\int_{h(x)}^{g(x)}f(t)\,dt\right)' = f(g(x))g'(x) - f(h(x))h'(x)
$$

**Example 4.** $F(x) = \displaystyle\int_x^{2x}\frac{dt}t$: $F'(x) = \frac1{2x}\cdot2 - \frac1x = 0$. So $F$ is constant! Indeed, $\ln2x - \ln x = \ln2$. On this curve, the area from 1 to 2 is as large as the one from 100 to 200.

**Example 5.** $F(x) = \displaystyle\int_{x}^{3}\cos t^2\,dt$: the variable is **below**, so $F'(x) = -\cos x^2$. This minus sign is a classic.

![The area under a curve between two moving edges. At the right edge, a strip is added, at the left one a strip is taken away.](/figures/movingedges.svg)

## Studying the function

**Example 6.** $F(x) = \displaystyle\int_0^x(t^2 - 4t + 3)e^{t}\,dt$. Where are its extremes? $F'(x) = (x - 1)(x - 3)e^x$: maximum at 1, minimum at 3. Nothing had to be integrated.

**Example 7.** $F(x) = \displaystyle\int_0^xe^{-t^2}\,dt$. $F' = e^{-x^2} > 0$: always rising. $F'' = -2xe^{-x^2}$: inflection point at 0. $F$ is odd. For $x \to \infty$, it goes to $\frac{\sqrt\pi}2 = 0.886$: two horizontal asymptotes. You can sketch this curve perfectly without a formula. It's the curve of the normal distribution.

**Example 8.** From the picture of $f$ to $F$: where $f$ is above the axis, $F$ rises. Where $f$ cuts the axis, $F$ has an extreme. Where $f$ has an extreme, $F$ has an inflection point. It's the same dictionary as between $f$ and $f'$, only one floor higher.

## With limits and L'Hôpital

**Example 9.** $\displaystyle\lim_{x\to0}\frac{\int_0^x\sin t^2\,dt}{x^3}$. Top and bottom go to 0: $\displaystyle\lim\frac{\sin x^2}{3x^2} = \frac13$.

**Example 10.** $\displaystyle\lim_{x\to0}\frac{\int_0^{x^2}\ln(1 + t)\,dt}{x^4}$: $\displaystyle\frac{2x\ln(1 + x^2)}{4x^3} = \frac{\ln(1 + x^2)}{2x^2} \to \frac12$.

Whenever you see an integral inside a limit, don't calculate the integral. L'Hôpital and the fundamental theorem together make it disappear.

## Tangents and equations

**Example 11.** Tangent to $F(x) = \displaystyle\int_1^x\frac{\ln t}{t}\,dt + 2x$ at $x = 1$: $F(1) = 0 + 2 = 2$, $F'(1) = 0 + 2 = 2$: $y = 2x$.

**Example 12.** Find $f$ and $a$ if $\displaystyle\int_a^xf(t)\,dt = x^2 - 5x + 6$ for all $x$. Differentiate: $f(x) = 2x - 5$. Put in $x = a$: $0 = a^2 - 5a + 6$: $a = 2$ or $a = 3$. With $x = a$, the integral is zero, and that gives you the second equation for free.

**Example 13.** $f(x) = 1 + \displaystyle\int_0^x2f(t)\,dt$. What's $f$? $f' = 2f$ and $f(0) = 1$: $f(x) = e^{2x}$. The growth of every colony of bacteria hides in an equation like this.

| You have | The derivative |
| --- | --- |
| $\int_a^xf$ | $f(x)$ |
| $\int_x^bf$ | $-f(x)$ |
| $\int_a^{g(x)}f$ | $f(g(x))\,g'(x)$ |
| $\int_{h(x)}^{g(x)}f$ | $f(g(x))\,g'(x) - f(h(x))\,h'(x)$ |
| $\int_a^bf$ with fixed limits | 0, it's a number |
| $x\int_a^xf$ | product rule: $\int_a^xf + xf(x)$ |

The last two rows are the ones that catch people.

## Your turn

**What's the derivative of $\int_3^x \frac{\sin t}{t} dt$?** $\frac{\sin x}{x}$.

**And of $\int_0^{x^3} \sqrt{1 + t} \, dt$?** $3x^2 \sqrt{1 + x^3}$.

**What's the value of $F(x) = \int_a^x f$ at $x = a$?** 0.

**$f$ cuts the axis from plus to minus at 4. What does $F$ do there?** It has a maximum.

**What's the derivative of $\int_0^1 e^{t^2} dt$ with respect to $x$?** 0, because it's just a number.

## What to take away

The derivative of the area function is the curve itself. With a function as the limit, multiply by its derivative, and a lower limit brings a minus.
