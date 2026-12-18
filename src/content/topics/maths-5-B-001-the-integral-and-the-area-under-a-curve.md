---
title: "The Integral and the Area Under a Curve"
level: 5
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Integration is the area under a curve, and it is also the sum of infinitely many tiny contributions. And that second meaning is the one the sciences actually use."
---
And a **definite integral** is the signed area between the graph of a function and the horizontal axis, over an interval:

$$
\int_a^b f(x)\, dx
$$

And the idea is old. And the Greek mathematicians used a method of exhaustion, breaking a region into ever more pieces to find its area exactly, and Archimedes used it to compute the area of a circle, and the calculus that came later was the same idea with the number of pieces sent to infinity.

And the reason the area is worth computing is that the same integral answers a second and more important question. And an integral adds up **small contributions**, and that is what every physical law of accumulation says.

## The idea of the sum

And the integral is a limit of sums. And you split the interval into many thin strips, approximate each by a rectangle, add the areas, and let the number of strips grow while they get thinner.

### Worked calculation: a rectangle approximation

And you want the area under $f(x) = x^2$ between 0 and 1. And with two strips of width 0.5, using the right-hand edge, the rectangles have heights $0.25$ and $1$, and the areas are $0.125$ and $0.5$, and the total is $0.625$.

And with four strips of width 0.25 the heights are $0.0625, 0.25, 0.5625, 1$, and the areas are $0.0156, 0.0625, 0.1406, 0.25$, and the total is $0.469$. And the true area is $\frac{1}{3} = 0.333$, and the approximations are heading down toward it as the strips get thinner.

## Signed area

And the integral is **signed**, and that matters. And a region above the axis contributes positively and a region below it contributes negatively, and a curve that crosses the axis gives an integral that is the difference of the two areas.

And so $\int_{-1}^{1} x\, dx = 0$, not because the region is empty but because the two halves cancel exactly.

### Worked calculation: signed area

And you want $\int_{-2}^{2} (x - 1)\, dx$. And the function is negative on $[-2, 1]$ and positive on $[1, 2]$, so the integral is the positive area from 1 to 2 minus the area from -2 to 1. And the primitive is $\frac{x^2}{2} - x$, and evaluating gives $\left(\frac{4}{2} - 2\right) - \left(\frac{4}{2} + 2\right) = 0 - 4 = -4$. And the negative sign says the region below the axis is bigger, which it is.

## The integral as a total

And the other reading of the integral is the one the sciences use most. And if $f(x)$ is a **rate**, a flow per unit time, then the definite integral $\int_{t_1}^{t_2} f(t)\, dt$ is the total accumulated over that interval. And if $f$ is a flow of charge then the integral is the charge delivered, and if $f$ is a flow of water then the integral is the volume delivered, and if $f$ is a rate of chemical consumption then the integral is the amount consumed.

And this second reading is the one that makes the integral indispensable rather than decorative. And the area under a curve is a geometric fact, and a rate summed over time is a physical fact, and they are the same number, and knowing that is what lets you compute things you cannot measure directly.

### Worked calculation: an integral in physics

And a current of $I(t) = 2 + t$ amperes flows for 4 seconds. And the charge delivered is:

$$
Q = \int_0^4 (2 + t)\, dt = \left[2t + \frac{t^2}{2}\right]_0^4 = 8 + 8 = 16 \text{ C}
$$

And the units work out, because amperes times seconds are coulombs.

## The trapezium rule and the midpoint rule

And sometimes there is no antiderivative to be found, and then you approximate, and the two standard methods are the trapezium rule and the midpoint rule.

And the **trapezium rule** replaces each strip by a trapezium rather than a rectangle, and the **midpoint rule** uses the height at the middle of each strip. And both improve as you add more strips, and the midpoint rule is usually the more accurate of the two because the curve bulges above and below its chord in equal measure.

### Worked calculation: the trapezium rule

And you want $\int_0^2 x^2\, dx$ with three strips of width $\frac{2}{3}$. And the heights are $0, \frac{4}{9}$ and $\frac{16}{9}$, and the rule gives $\frac{2}{3}\left(\frac{0 + \frac{4}{9}}{2} + \frac{\frac{4}{9} + \frac{16}{9}}{2} + \frac{\frac{16}{9} + \frac{16}{9}}{2}\right)$, which is $\frac{2}{3}(0.222 + 1.111 + 1.778) = \frac{2}{3}(3.111) = 2.07$.

And the exact answer is $\frac{8}{3} = 2.67$, and the approximation is low, and adding more strips brings it up toward the true value.

## The indefinite integral

And the **indefinite integral** writes down the family of functions whose derivative is the integrand:

$$
\int f(x)\, dx = F(x) + C
$$

And the $C$ is the **constant of integration**, and it is there because the derivative of a constant is zero, so any constant added to an antiderivative is still an antiderivative. And it is not a nuisance, it is a reminder that an antiderivative is not unique.

And the standard results are the **power rule** $\int x^n\, dx = \frac{x^{n+1}}{n+1} + C$ for $n \ne -1$, and $\int \frac{1}{x}\, dx = \ln|x| + C$, and the sum rule and the constant multiple rule.

## Integrals that have no elementary answer

And some functions simply do not have an antiderivative you can write down. And $\int e^{-x^2}\, dx$ is the famous one, and it is called the **error function** and is tabulated rather than derived, and it is the normal distribution's integral in disguise.

And that is not a failure. And the definite integral still exists, and you can compute it to any accuracy you like by numerical methods, and that is how a computer evaluates the normal distribution.

## Where the sciences need it

And in physics the integral is how you get from a rate to a total. And the work done by a force that varies with position is $\int F\, dx$, and the impulse is $\int F\, dt$, and the charge is $\int I\, dt$, and the energy stored in a capacitor is $\int V\, dq$.

And in chemistry the concentration of a product after time $t$ is $\int \text{rate}\, dt$, and the amount of heat released in a reaction is the integral of the rate of heat loss.

And in biology the total number of bacteria produced over a growth curve is the integral of the growth rate, and the area under a growth curve gives the total biomass.

## Your turn

**What is the value of $\int_0^3 2x\, dx$?** It is $[x^2]_0^3 = 9$.

**Why does $\int_{-1}^{1} x\, dx = 0$?** Because the integrand is odd, and the region above the axis exactly cancels the region below it.

**A current of 3 A flows for 5 seconds. How much charge passes?** $Q = \int_0^5 3\, dt = 15$ C.

**Why does the indefinite integral need a constant of integration?** Because the derivative of a constant is zero, so adding any constant to an antiderivative gives another antiderivative of the same function.

**What is $\int x^3\, dx$?** It is $\frac{x^4}{4} + C$.

## What to take away

A definite integral is the signed area under a curve over an interval, computed as a limit of sums of thin strips. And the same integral adds up small contributions, so it turns a rate into a total, and that is how physics and chemistry use it. And an indefinite integral is a family of antiderivatives, one for each value of the constant of integration.
