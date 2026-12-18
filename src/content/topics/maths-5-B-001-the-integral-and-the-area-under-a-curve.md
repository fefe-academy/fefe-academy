---
title: "The Integral and the Area Under a Curve"
level: 5
subject: maths
unit: "B"
order: 1
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Integration is the area under a curve, and it is also the sum of infinitely many tiny contributions. That second meaning is the one the sciences actually use."
---
What is a definite integral? A **definite integral** is the signed area between the graph of a function and the horizontal axis, over an interval:

$$
\int_a^b f(x)\, dx
$$

$$
\int_a^b f(x)\, dx
$$

$$
\int_a^b f(x)\, dx
$$

The idea is old. The Greek mathematicians used a method of exhaustion, breaking a region into ever more pieces to find its area exactly, and Archimedes used it to compute the area of a circle, and the calculus that came later was the same idea with the number of pieces sent to infinity.

The reason the area is worth computing is that the same integral answers a second and more important question. An integral adds up **small contributions**, and that is what every physical law of accumulation says.

## How is the integral a limit of sums?

The integral is a limit of sums. You split the interval into many thin strips, approximate each by a rectangle, add the areas, and let the number of strips grow while they get thinner.

### How do you calculate a rectangle approximation?

You want the area under $f(x) = x^2$ between 0 and 1. With two strips of width 0.5, using the right-hand edge, the rectangles have heights $0.25$ and $1$, and the areas are $0.125$ and $0.5$, and the total is $0.625$.

With four strips of width 0.25 the heights are $0.0625, 0.25, 0.5625, 1$, and the areas are $0.0156, 0.0625, 0.1406, 0.25$, and the total is $0.469$. The true area is $\frac{1}{3} = 0.333$, and the approximations are heading down toward it as the strips get thinner.

## What is signed area?

The integral is **signed**, and that matters. A region above the axis contributes positively and a region below it contributes negatively, and a curve that crosses the axis gives an integral that is the difference of the two areas.

$\int_{-1}^{1} x\, dx = 0$, not because the region is empty but because the two halves cancel exactly.

### How do you calculate signed area?

You want $\int_{-2}^{2} (x - 1)\, dx$. The function is negative on $[-2, 1]$ and positive on $[1, 2]$, so the integral is the positive area from 1 to 2 minus the area from -2 to 1. The primitive is $\frac{x^2}{2} - x$, and evaluating gives $\left(\frac{4}{2} - 2\right) - \left(\frac{4}{2} + 2\right) = 0 - 4 = -4$. The negative sign says the region below the axis is bigger, which it is.

## How is the integral a total?

The other reading of the integral is the one the sciences use most. If $f(x)$ is a **rate**, a flow per unit time, then the definite integral $\int_{t_1}^{t_2} f(t)\, dt$ is the total accumulated over that interval. If $f$ is a flow of charge then the integral is the charge delivered, and if $f$ is a flow of water then the integral is the volume delivered, and if $f$ is a rate of chemical consumption then the integral is the amount consumed.

This second reading is the one that makes the integral indispensable rather than decorative. The area under a curve is a geometric fact, and a rate summed over time is a physical fact, and they are the same number, and knowing that is what lets you compute things you cannot measure directly.

### How do you calculate an integral in physics?

A current of $I(t) = 2 + t$ amperes flows for 4 seconds. The charge delivered is:

$$
Q = \int_0^4 (2 + t)\, dt = \left[2t + \frac{t^2}{2}\right]_0^4 = 8 + 8 = 16 \text{ C}
$$

The units work out, because amperes times seconds are coulombs.

## What are the trapezium and midpoint rules?

Sometimes there is no antiderivative to be found, and then you approximate, and the two standard methods are the trapezium rule and the midpoint rule.

The **trapezium rule** replaces each strip by a trapezium rather than a rectangle, and the **midpoint rule** uses the height at the middle of each strip. Both improve as you add more strips, and the midpoint rule is usually the more accurate of the two because the curve bulges above and below its chord in equal measure.

### How do you calculate with the trapezium rule?

You want $\int_0^2 x^2\, dx$ with three strips of width $\frac{2}{3}$. The heights are $0, \frac{4}{9}$ and $\frac{16}{9}$, and the rule gives $\frac{2}{3}\left(\frac{0 + \frac{4}{9}}{2} + \frac{\frac{4}{9} + \frac{16}{9}}{2} + \frac{\frac{16}{9} + \frac{16}{9}}{2}\right)$, which is $\frac{2}{3}(0.222 + 1.111 + 1.778) = \frac{2}{3}(3.111) = 2.07$.

The exact answer is $\frac{8}{3} = 2.67$, and the approximation is low, and adding more strips brings it up toward the true value.

## What is the indefinite integral?

The **indefinite integral** writes down the family of functions whose derivative is the integrand:

$$
\int f(x)\, dx = F(x) + C
$$

The $C$ is the **constant of integration**, and it is there because the derivative of a constant is zero, so any constant added to an antiderivative is still an antiderivative. It is not a nuisance, it is a reminder that an antiderivative is not unique.

The standard results are the **power rule** $\int x^n\, dx = \frac{x^{n+1}}{n+1} + C$ for $n \ne -1$, and $\int \frac{1}{x}\, dx = \ln|x| + C$, and the sum rule and the constant multiple rule.

## What if an integral has no elementary answer?

Some functions simply do not have an antiderivative you can write down. $\int e^{-x^2}\, dx$ is the famous one, and it is called the **error function** and is tabulated rather than derived, and it is the normal distribution's integral in disguise.

That is not a failure. The definite integral still exists, and you can compute it to any accuracy you like by numerical methods, and that is how a computer evaluates the normal distribution.

## Where do the sciences need integrals?

In physics the integral is how you get from a rate to a total. The work done by a force that varies with position is $\int F\, dx$, and the impulse is $\int F\, dt$, and the charge is $\int I\, dt$, and the energy stored in a capacitor is $\int V\, dq$.

In chemistry the concentration of a product after time $t$ is $\int \text{rate}\, dt$, and the amount of heat released in a reaction is the integral of the rate of heat loss.

In biology the total number of bacteria produced over a growth curve is the integral of the growth rate, and the area under a growth curve gives the total biomass.

## Your turn

**What is the value of $\int_0^3 2x\, dx$?** It is $[x^2]_0^3 = 9$.

**Why does $\int_{-1}^{1} x\, dx = 0$?** Because the integrand is odd, and the region above the axis exactly cancels the region below it.

**A current of 3 A flows for 5 seconds. How much charge passes?** $Q = \int_0^5 3\, dt = 15$ C.

**Why does the indefinite integral need a constant of integration?** Because the derivative of a constant is zero, so adding any constant to an antiderivative gives another antiderivative of the same function.

**What is $\int x^3\, dx$?** It is $\frac{x^4}{4} + C$.

## What to take away

A definite integral is the signed area under a curve over an interval, computed as a limit of sums of thin strips. The same integral adds up small contributions, so it turns a rate into a total, and that is how physics and chemistry use it. An indefinite integral is a family of antiderivatives, one for each value of the constant of integration.
