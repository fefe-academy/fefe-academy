---
title: "Exponential and Logarithmic Equations, Harder Ones"
level: 4
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When the unknown is upstairs or inside a logarithm, three tricks solve nearly everything. Practice them on equations that look frightening."
---
In 1947, a shepherd boy throws a stone into a cave by the Dead Sea and hears something break. Inside, there are clay jars with old scrolls. How old? You measure how much carbon-14 is left in the linen that they were wrapped in: about 79%. Now there's an equation with the unknown up in the exponent, $0.79 = 0.5^{t/5730}$. The answer is some 1,950 years. Equations like this one are clocks.

## Exponential equations: three types

| Type | What you do |
| --- | --- |
| the same base is possible | compare the exponents |
| several powers of the same base, added | substitute $t = a^x$ |
| nothing fits | take logarithms |

**Example 1.** Same base. $\frac{8^{x + 1}}{4^{x - 2}} = 2\sqrt 2$: $2^{3x + 3 - 2x + 4} = 2^{3/2}$: $x + 7 = \frac 32$, $x = -\frac{11}{2}$.

**Example 2.** Substitution. $4^x - 3 \cdot 2^{x + 1} + 8 = 0$. $4^x = t^2$, and $2^{x + 1} = 2t$. $t^2 - 6t + 8 = 0$: $t = 2$ or 4: $x = 1$ or 2.

**Example 3.** $3^x + 3^{2 - x} = 10$: $t + \frac 9t = 10$: $t^2 - 10t + 9 = 0$: $t = 1$ or 9: $x = 0$ or 2.

**Example 4.** $5^{2x} - 4 \cdot 5^x - 5 = 0$: $t = 5$ or $t = -1$. A power of 5 is never negative, so only $x = 1$. The false solution says goodbye by itself.

**Example 5.** Logarithms. $3^{x} = 2^{x + 2}$: $x\ln 3 = (x + 2)\ln 2$: $x = \frac{2\ln 2}{\ln 3 - \ln 2} = 3.42$.

**Example 6.** $2^x + 2^{x + 1} + 2^{x + 3} = 88$: factor: $2^x(1 + 2 + 8) = 88$: $2^x = 8$, $x = 3$. Never take the logarithm of a sum. Put it together first.

**Example 7.** Different bases that go together: $4^x + 6^x = 2 \cdot 9^x$. Divide by $9^x$: $\left(\frac 23\right)^{2x} + \left(\frac 23\right)^x - 2 = 0$: $t = 1$ or $-2$: $x = 0$.

## Logarithmic equations

The recipe: say where everything exists, get **one** logarithm on each side, and take away the logs. At the end, check.

**Example 8.** $\log(x + 6) + \log(x - 3) = 1$: $(x + 6)(x - 3) = 10$: $x^2 + 3x - 28 = 0$: $x = 4$ or $-7$. Domain: $x > 3$. So 4.

**Example 9.** $2\log x - \log(x + 6) = 0$: $\log x^2 = \log(x + 6)$, so $x^2 = x + 6$: $x = 3$ (not $-2$).

**Example 10.** $\log_2 x + \log_4 x = 6$: $\log_4 x = \frac 12\log_2 x$: $\frac 32\log_2 x = 6$, $x = 16$. First bring them all to the same base.

**Example 11.** $(\log x)^2 - \log x^3 + 2 = 0$: $t^2 - 3t + 2 = 0$: $t = 1$ or 2: $x = 10$ or 100. Here, $(\log x)^2$ and $\log x^2$ aren't the same.

**Example 12.** $x^{\log x} = 100x$. The unknown's upstairs and downstairs! Take the log: $(\log x)^2 = 2 + \log x$: $t = 2$ or $-1$: $x = 100$ or $0.1$.

![Two curves: 3 to the x plus 9 divided by 3 to the x, and the horizontal line at 10. They cross at 0 and at 2, with the lowest point at 6 in the middle.](/figures/expsub.svg)

## Systems

**Example 13.** $2^x + 3^y = 17$ and $2^{x + 1} - 3^{y} = 7$. With $u = 2^x$ and $v = 3^y$: $u + v = 17$, $2u - v = 7$: $u = 8$, $v = 9$: $x = 3$, $y = 2$.

**Example 14.** $\log x + \log y = 3$ and $x - 5y = 50$. The first says $xy = 1000$, so $5y^2 + 50y - 1000 = 0$: $y^2 + 10y - 200 = 0$: $y = 10$, $x = 100$.

## Equations as clocks

**Example 15.** Coffee at 90 °C in a room at 20 °C: $T = 20 + 70e^{-kt}$. After 5 minutes, it's 69 °C. $e^{-5k} = 0.7$: $k = 0.0713$. When can you drink it, at 55 °C? $e^{-kt} = 0.5$: $t = \frac{\ln 2}{0.0713} = 9.7$ min.

## Inequalities, with one trap

**Example 16.** $0.8^x < 0.1$: take logarithms: $x\ln 0.8 < \ln 0.1$. Now divide by $\ln 0.8$. But that's a **negative** number, so the sign turns around: $x > \frac{\ln 0.1}{\ln 0.8} = 10.3$. It makes sense, too: if something shrinks, then you have to wait longer for it to become small.

**Example 17.** $\log_2(x - 1) < 3$: the inside has to be less than 8, and it has to exist: $1 < x < 9$. Whoever only writes $x < 9$ has let in all the numbers for which there isn't any logarithm.

## Which type is it?

Before you write anything, look for ten seconds. Are all the numbers powers of the same base, and is there only one term on each side? Then compare exponents. Is there a plus or a minus between powers? Then it's nearly always a substitution, and you should look for one power that's the square of another. Is there one power on each side, and the bases have nothing in common? Then take logarithms of both sides.

With logarithms, there's a similar question. Is every term a logarithm of the same base? Then put them together to one on each side. Is there a number without a logarithm? Turn it into one: $2 = \log 100$. Are there squares or products of logarithms? Then it's a substitution again, with $t = \log x$.

## Your turn

**What's the substitution for $9^x - 4 \cdot 3^x + 3 = 0$?** $t = 3^x$, so that $9^x = t^2$.

**Solve $7^x = 20$.** $x = \frac{\ln 20}{\ln 7} = 1.54$.

**Why can $t = -2$ be thrown out when $t = 5^x$?** Because a power of a positive base is always positive.

**What has to be checked at the end of a logarithmic equation?** That everything inside the logarithms is positive.

**Solve $\log_3 x = 4$.** $x = 81$.

## What to take away

Same base, substitution or logarithms: one of the three always works. Never take the logarithm of a sum, and check that every logarithm in the original equation exists.
