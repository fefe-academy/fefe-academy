---
title: "Logarithmic and Implicit Differentiation"
level: 4
subject: maths
unit: "I"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "For x to the x, and for curves that don't let you solve for y, there are two elegant tricks. Both of them rest on the chain rule."
---
What's the derivative of $x^x$? "The power rule," says one. "No, the exponential rule," says another. And both of them are wrong. In the first rule, the exponent has to be a fixed number, and in the second, the base does. Here, neither of them stands still. So it isn't on any list. But there's a trick, over 300 years old, that brings the exponent down to where you can deal with it.

## Take the logarithm first

1. Write $\ln y = \ln f(x)$ and simplify.
2. Differentiate both sides. On the left, the chain rule gives $\frac{y'}{y}$.
3. Multiply by $y$.

**Example 1.** $y = x^x$: $\ln y = x\ln x$. $\frac{y'}{y} = \ln x + 1$. So $y' = x^x(\ln x + 1)$.

And where's it the smallest? $\ln x = -1$: $x = \frac 1e$. There, it's 0.692.

**Example 2.** $y = (\sin x)^{x}$: $\ln y = x\ln\sin x$: $\frac{y'}{y} = \ln\sin x + \frac{x\cos x}{\sin x}$. $y' = (\sin x)^x\left(\ln\sin x + x\cot x\right)$.

**Example 3.** It also helps with long products: $y = \frac{x^3\sqrt{x + 1}}{(2x - 1)^4}$. $\ln y = 3\ln x + \frac 12\ln(x + 1) - 4\ln(2x - 1)$. So $y' = y\left(\frac 3x + \frac{1}{2(x + 1)} - \frac{8}{2x - 1}\right)$. At $x = 3$: $y = \frac{27 \cdot 2}{625} = 0.0864$, and $y' = 0.0864(1 + 0.125 - 1.6) = -0.041$.

| Type | Rule |
| --- | --- |
| $x^n$: variable downstairs | power rule |
| $a^x$: variable upstairs | $a^x\ln a$ |
| $x^x$: both | logarithm first |

$\frac{y'}{y}$ is called the **logarithmic derivative**. It says by how much something grows in proportion to its size. For a population with 3% growth, it's 0.03.

## Curves that aren't functions

$x^2 + y^2 = 25$ is a circle. To differentiate, you could solve for $y$, and then there are two halves with roots. But you don't have to.

Think of $y$ as a function of $x$, and differentiate the equation as it stands. Each time you differentiate something with $y$, a $y'$ comes along, by the chain rule.

**Example 4.** $2x + 2y \cdot y' = 0$: $y' = -\frac xy$. At $(3, 4)$: $-\frac 34$. And that's perpendicular to the radius with the slope $\frac 43$. Precisely as it should be.

![The circle with the radius 5 and its tangent at the point 3 4, with the slope minus three quarters.](/figures/imptan.svg)

**Example 5.** $x^3 + y^3 = 9xy$: a curve with a loop, drawn for the first time by Descartes. $3x^2 + 3y^2y' = 9y + 9xy'$. On the right, it's a product! $y' = \frac{9y - 3x^2}{3y^2 - 9x} = \frac{3y - x^2}{y^2 - 3x}$. At $(2, 4)$: $\frac{12 - 4}{16 - 6} = \frac 45$.

![A curve with a loop in the first quadrant, and its tangent at the point 2 4.](/figures/folium.svg)

**Example 6.** The tangent there: $y = 4 + 0.8(x - 2)$. And to solve this equation for $y$, you'd need Cardano's formula. Nobody wants that.

**Example 7.** An ellipse: $\frac{x^2}{16} + \frac{y^2}{9} = 1$: $\frac x8 + \frac{2yy'}{9} = 0$: $y' = -\frac{9x}{16y}$. So at $(x_0, y_0)$, the tangent's $\frac{x_0x}{16} + \frac{y_0y}{9} = 1$. You simply replace one $x$ and one $y$ by the point. It works for all conics.

**Example 8.** $e^{xy} + y = 3$. At $x = 0$: $1 + y = 3$, so $y = 2$. Differentiate: $e^{xy}(y + xy') + y' = 0$. At $(0, 2)$: $2 + y' = 0$: $y' = -2$.

## Inverse functions, easily

**Example 9.** $y = \arcsin x$ means $\sin y = x$. Differentiate: $\cos y \cdot y' = 1$: $y' = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}$. And $y = \ln x$: $e^y = x$, $e^yy' = 1$: $y' = \frac 1x$. Half of the table of derivatives in two lines.

## Things that change together

Everything can depend on the time $t$ as well. Then each variable gets its own derivative.

**Example 10.** A ladder of 5 m leans on a wall. Its foot slides away at 0.6 m/s. How fast does the top come down when the foot's 3 m from the wall? $x^2 + y^2 = 25$: $2xx' + 2yy' = 0$: $y' = -\frac{xx'}{y} = -\frac{3 \cdot 0.6}{4} = -0.45$ m/s. And when the foot's at 4.8 m: $y = 1.4$: $-2.06$ m/s. The closer to the ground, the faster.

**Example 11.** A balloon's filled with 100 cm³ of air a second. How fast does its radius grow at $r = 10$ cm? $V = \frac 43\pi r^3$: $V' = 4\pi r^2r'$: $r' = \frac{100}{400\pi} = 0.080$ cm/s. At 20 cm, only a quarter of that.

**Example 12.** $y = a^x$ with the logarithm: $\ln y = x\ln a$, $\frac{y'}{y} = \ln a$, $y' = a^x\ln a$. And $y = x^n$: $\ln y = n\ln x$, $y' = x^n \cdot \frac nx = nx^{n - 1}$. So this proves the power rule for every real exponent.

## Your turn

**What's the derivative of $\ln y$ with respect to $x$?** $\frac{y'}{y}$.

**When do you take the logarithm before differentiating?** When the variable's in the base and in the exponent, or for long products and quotients.

**What's the derivative of $y^3$ with respect to $x$?** $3y^2y'$.

**$x^2 + y^2 = 1$. What's $y'$?** $-\frac xy$.

**What's the derivative of $xy$ with respect to $x$?** $y + xy'$.

## What to take away

With the variable upstairs and downstairs, take the logarithm first. When you can't solve for y, differentiate the whole equation and remember that each y brings a y′ with it.
