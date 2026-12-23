---
title: "The Derivative and the Rate of Change"
level: 4
subject: maths
unit: "B"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "The derivative is the slope of a curve at a single point, and it works like the speedometer in a car. A few rules let you find it for almost any formula."
---
What is the derivative of a function at a point? It is the slope of the
**tangent line** there, the straight line that passes through the point
with the same steepness as the curve. It is also the **instantaneous
rate of change** of the function at that point.

Both descriptions lead to the same calculation. You take the slope of
the **secant line**, which passes through two points of the curve, and
let the second point slide toward the first:

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

This is the limit idea doing exactly what it was invented for.

## What does the derivative mean in ordinary words?

The derivative measures how much the output changes for a small change
in the input. The smaller the change in the input, the more precisely
the answer describes what happens right at that point.

If you have ever watched the dashboard of a car, you know the difference
between the speedometer and your average speed. The speedometer shows a
derivative, because at every instant it reports how fast your position
is changing. The average speed of the whole trip is the slope of a
secant line.

### How do you calculate the derivative of a square?

Take $f(x) = x^2$, and find the derivative at $x = 3$. The slope of the
secant line, called the **difference quotient**, is:

$$
\frac{(3 + h)^2 - 3^2}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h
$$

Letting $h$ approach zero leaves 6, so $f'(3) = 6$. The same calculation
at any other point gives $f'(x) = 2x$.

## What rules make differentiation routine?

In practice you rarely calculate the limit yourself, because there are
rules.

The **constant rule** says that the derivative of a constant is 0. The
**sum rule** says that the derivative of a sum is the sum of the
derivatives. The **constant multiple rule** says that the derivative of
$k f(x)$ is $k f'(x)$. The **power rule** is the one you will use most:

$$
\frac{d}{dx}(x^n) = n x^{n-1}
$$

The **product rule** is $(fg)' = f'g + fg'$. The **quotient rule** is
$\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$. The **chain rule**
handles a function inside another function:

$$
\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)
$$

### How do you calculate with the chain rule?

You want the derivative of $f(x) = (3x + 1)^4$. The chain rule tells you
to take the derivative of the outside and multiply it by the derivative
of the inside. The outside is $u^4$, whose derivative is $4u^3$, and the
inside is $3x + 1$, whose derivative is 3.

$$
f'(x) = 4(3x + 1)^3 \times 3 = 12(3x + 1)^3
$$

### How do you calculate with the product rule?

Take $f(x) = x^2(3x + 1)$. The product rule gives
$f'(x) = 2x(3x + 1) + x^2(3) = 6x^2 + 2x + 3x^2 = 9x^2 + 2x$.

The sine and the cosine have simple derivatives too, as long as $x$ is
in radians. The derivative of $\sin x$ is $\cos x$, and the derivative
of $\cos x$ is $-\sin x$.

## How do you differentiate from first principles?

All the rules rest on the limit definition, so it is worth working
through one example from start to finish.

### How do you differentiate x cubed from first principles?

Take $f(x) = x^3$, and find $f'(a)$. The difference quotient is:

$$
\frac{(a + h)^3 - a^3}{h} = \frac{a^3 + 3a^2h + 3ah^2 + h^3 - a^3}{h} = 3a^2 + 3ah + h^2
$$

Letting $h$ approach zero leaves $3a^2$, and so $f'(x) = 3x^2$.

The same thing happens every time. One factor of $h$ in the numerator
cancels the $h$ in the denominator, everything that still contains an
$h$ vanishes in the limit, and what is left is the derivative.

## What does the derivative mean in the sciences?

If $s$ is the position of an object along a line, then $\frac{ds}{dt}$
is its velocity $v$, and $\frac{dv}{dt}$ is its acceleration. The
acceleration is therefore the derivative of a derivative, called the
**second derivative** of the position.

In chemistry, the rate of a reaction is the derivative of a
concentration with respect to time. In electricity, the current is
$\frac{dQ}{dt}$, the rate at which charge $Q$ flows past a point. In
biology, the growth rate of a population is a derivative too. The
**logistic curve** describes a population that grows quickly at first
and then levels off as food or space runs short.

### How do you calculate velocity from position?

An object's position is $s(t) = 4t^2 + 3t$ meters. Its velocity is
$v(t) = 8t + 3$ m/s, and its acceleration is $a(t) = 8$ m/s². At $t = 2$
s the object is at $s = 22$ m and moving at 19 m/s.

## How are higher derivatives related to curvature?

Differentiating again gives the **second derivative**, which measures
how the slope itself is changing. When it is positive the graph bends
upward, like a bowl, and when it is negative the graph bends downward.

The second derivative also tells you how tight a bend is. The **radius
of curvature** of the graph of $y(x)$ is
$R = \frac{(1 + y'^2)^{3/2}}{|y''|}$, and it is the radius of the circle
that fits the curve best at that point. The smaller it is, the sharper
the bend.

The third derivative of position has a name as well, the **jerk**. It is
the rate of change of the acceleration. A roller coaster can feel
violent when the jerk is large, even if the acceleration itself is
modest.

## How does the chain rule handle units and motion?

The chain rule takes care of changes of unit. If a car's position is
given in kilometers and you differentiate with respect to time in hours,
you get kilometers per hour. To get meters per second you multiply by
1,000 meters per kilometer and divide by 3,600 seconds per hour, which
means dividing by 3.6.

### How do you use the chain rule for a falling object?

An object is dropped from 100 meters, and its height is
$h(t) = 100 - 5t^2$ meters. Its velocity is $h'(t) = -10t$ m/s. At
$t = 4$ s it is falling at 40 m/s, which is 144 km/h.

Now suppose you want to know how fast the velocity changes with the
height instead of with the time. Both of them depend on $t$, so the
chain rule gives:

$$
\frac{dv}{dh} = \frac{dv}{dt} \div \frac{dh}{dt} = \frac{-10}{-10t} = \frac{1}{t}
$$

At $t = 4$ s that is 0.25 m/s per meter, so each meter of fall changes
the velocity by a quarter of a meter per second. At $t = 1$ s it is 1
m/s per meter. The object is moving more slowly then, so gravity has
more time to act during each meter.

## How is the slope of a curve used in the sciences?

The derivative also finds the highest and the lowest points of a smooth
curve, because the tangent is level there and the derivative is zero.
That is how you find the angle that sends a ball the farthest, the load
at which a motor is most efficient, and the temperature at which an
enzyme works fastest.

In thermodynamics, slopes are often quantities in their own right. The
slope of a graph of pressure against volume tells you how stiff a gas
is. The slope of the chemical potential against pressure, at a constant
temperature, is the volume of one mole.

## Your turn

**What is the derivative of $f(x) = 5x^3$?** The power rule gives $3x^2$
for $x^3$, and multiplying by 5 gives $f'(x) = 15x^2$.

**What is the derivative of $f(x) = \sin x$ when $x$ is in radians?** It
is $\cos x$, and the proof uses the limit
$\lim_{h \to 0} \frac{\sin h}{h} = 1$.

**The position of an object is $s(t) = 10t$ meters. What is its
velocity?** It is $\frac{ds}{dt} = 10$ m/s, and it stays the same the
whole time.

**What is the derivative of $f(x) = (2x^2)^3$?** By the chain rule it is
$3(2x^2)^2 \times 4x = 48x^5$, the same as you get by differentiating
$8x^6$.

**Why must a differentiable function also be continuous?** Because a jump or a hole in the graph would leave no single slope at the point, and the tangent line could not be defined there.

## What to take away

The derivative at a point is the slope of the tangent line there, and
you calculate it as the limit of the slopes of secant lines. The rules,
above all the power rule and the chain rule, let you find it without
limits. In the sciences the derivative is a rate of change, so the
derivative of position is velocity and the derivative of charge is
current.
