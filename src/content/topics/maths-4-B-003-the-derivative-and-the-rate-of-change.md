---
title: "The Derivative and the Rate of Change"
level: 4
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The derivative is the slope of the tangent line, and it is also the speedometer of mathematics. And once you can do one, you can do them all."
---
And if a straight line has a gradient, then a curve has a **tangent**, a line that just touches it at one point and stays on the same side. And the derivative of a function at a point is the slope of that tangent line, and it is also the **instantaneous rate of change** of the function at that point.

And the two definitions are the same thing seen from two directions. And the definition that makes it computable comes from the idea of a limit: take the slope of the secant line through two points on the curve, and let the second point slide towards the first:

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

And this is the limit idea doing exactly what it was invented for.

## The idea in ordinary words

And the derivative measures how much the output changes for a small change in the input, and the smaller the change you make in the input, the more precisely the answer describes the behavior right at that point.

And if you have ever driven a car, then you know the difference between your speedometer and your average speed. And the speedometer is the derivative, because at every instant it reports the rate of change of your position with respect to time. And the average speed over the whole journey is a secant slope, and the speedometer is the limit of those secant slopes.

### Worked calculation: the derivative of a square

And $f(x) = x^2$, and you want the derivative at $x = 3$. And the difference quotient is:

$$
\frac{(3 + h)^2 - 3^2}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h
$$

And letting $h$ approach zero leaves 6. And so $f'(3) = 6$, and the general result is $f'(x) = 2x$.

## The rules that make it routine

And you will never do the limit calculation in practice, because there are rules.

And the **constant rule** says the derivative of a constant is 0, and the **sum rule** says the derivative of a sum is the sum of the derivatives, and the **constant multiple rule** says the derivative of $k f(x)$ is $k f'(x)$. And the **power rule** is the workhorse:

$$
\frac{d}{dx}(x^n) = n x^{n-1}
$$

And the **product rule** is $(fg)' = f'g + fg'$, and the **quotient rule** is $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$, and the **chain rule** handles a function of a function:

$$
\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)
$$

### Worked calculation: the chain rule

And you want the derivative of $f(x) = (3x + 1)^4$. And the chain rule says take the derivative of the outside and multiply by the derivative of the inside. And the outside is $u^4$, whose derivative is $4u^3$, and the inside is $3x + 1$, whose derivative is 3. And so:

$$
f'(x) = 4(3x + 1)^3 \times 3 = 12(3x + 1)^3
$$

### Worked calculation: the product rule

And $f(x) = x^2(3x + 1)$. And $f'(x) = 2x(3x + 1) + x^2(3) = 6x^2 + 2x + 3x^2 = 9x^2 + 2x$.

## Differentiating from first principles

And the limit definition is the definition, and it is worth doing once completely so that the rules have something to rest on.

### Worked calculation: from first principles

And $f(x) = x^3$, and you want $f'(a)$. And the difference quotient is:

$$
\frac{(a + h)^3 - a^3}{h} = \frac{a^3 + 3a^2h + 3ah^2 + h^3 - a^3}{h} = 3a^2 + 3ah + h^2
$$

And letting $h$ approach zero leaves $3a^2$, and so $f'(x) = 3x^2$.

And the pattern is worth noticing. And the $h$ in the denominator is there to cancel one factor of $h$ in the difference, and everything that still contains an $h$ vanishes in the limit, and what is left is the derivative.

## The derivative as a physical quantity

And this is where the subject earns its place.

And if $s$ is the position of an object along a line, then $\frac{ds}{dt}$ is its velocity, and $\frac{dv}{dt}$ is its acceleration. And the second derivative of position is therefore acceleration, and the second derivative of position with respect to distance is the curvature.

And in chemistry, the rate of a reaction is $\frac{d\text{concentration}}{dt}$, and the whole of the rate equations is about derivatives. And in electricity, $\frac{dV}{dt}$ is the current, because current is the rate of flow of charge. And in biology, the rate of growth of a population is its derivative, and the logistic curve is the shape that growth takes when the population runs out of food.

### Worked calculation: velocity from position

And an object's position is $s(t) = 4t^2 + 3t$ meters. And the velocity is $v(t) = 8t + 3$ m/s, and the acceleration is $a(t) = 8$ m/s². And at $t = 2$ s the object is at $s = 22$ m and moving at 19 m/s.

## Higher derivatives and curvature

And differentiating again gives the **second derivative**, and that measures how the slope itself is changing. And a large positive second derivative means the graph is curving upward, and a large negative one means it is curving downward.

And the second derivative also has a geometric meaning, because the radius of curvature of a circle is $R = \frac{(1 + y'^2)^{3/2}}{|y''|}$, and that is the formula behind the design of a road on a banked curve.

And the third derivative has a name too, the **jerk**, and it is the rate of change of acceleration, and it is why the transition at the end of a roller coaster ride can feel violent even when the acceleration itself is modest.

## The chain rule and the physics of motion

And the chain rule is not just an algebraic trick, and the clearest demonstration is a change of units. And if a car's speed is given in kilometers per hour and you differentiate with respect to time in hours, you get kilometers per hour, and if you change to meters per second the answer changes by a factor, and the chain rule is what keeps you straight.

### Worked calculation: the chain rule with units

And a projectile's height is $h(t) = 100 - 5t^2$ meters, and the velocity is $h'(t) = -10t$ m/s. And at $t = 4$ s the projectile is falling at 40 m/s, which is 144 km/h.

And now suppose you want the speed as a function of height instead, and $h$ is a function of $t$, so you use the chain rule:

$$
\frac{dv}{dh} = \frac{dv}{dt} \div \frac{dh}{dt} = \frac{-10t}{-10t} = 1
$$

And the answer is 1 m/s per meter, which makes sense, because on the way down the speed and the height fallen are the same number.

## The gradient of a curve in the sciences

And the derivative is also how you find the fastest or the slowest point of a curve, by setting the derivative to zero. And that is how you find the point of maximum efficiency of a solar panel, and the angle that maximizes the range of a projectile, and the temperature at which a reaction rate is greatest.

And the **gradient of a curve** in thermodynamics is a quantity in its own right. And the slope of a pressure against volume curve for a gas is related to the stiffness of the gas, and the slope of a chemical potential against pressure is the volume per mole.

## Your turn

**Find the derivative of $f(x) = 5x^3$.** By the power rule, $f'(x) = 15x^2$.

**What is the derivative of $f(x) = \sin x$?** It is $\cos x$, and it comes from the limit $\lim_{h \to 0} \frac{\sin h}{h} = 1$.

**If $s(t) = 10t$ meters, what is the velocity?** It is $\frac{ds}{dt} = 10$ m/s.

**Find the derivative of $f(x) = (2x^2)^3$.** By the chain rule, $f'(x) = 3(2x^2)^2 \times 4x = 24x^2(2x^2)^2$.

**Why must a differentiable function also be continuous?** Because a jump or a hole in the graph would leave no single slope at the point, and the tangent line could not be defined there.

## What to take away

The derivative at a point is the slope of the tangent line there, computed as the limit of the secant slopes. And the routine rules, above all the power rule and the chain rule, let you find it without limits. And in the sciences the derivative is a rate of change, so the derivative of position is velocity and the derivative of voltage is current.
