---
title: "The Derivative and the Integral as Opposites"
level: 5
subject: maths
unit: "E"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Differentiating and integrating look like two separate subjects, and each one undoes the other. The theorem that says so is the most important one in calculus."
---
How are the derivative and the integral opposites? Each one undoes the
other. If you integrate a function and then differentiate the result,
you get back the function you started with. Isaac Newton worked this out
in 1665 and 1666, Gottfried Leibniz found it independently in 1675, and
both of them built their calculus on it. The careful proof, based on
limits, came only in the nineteenth century.

The connection is called the **fundamental theorem of calculus**, and it
has two parts.

The **first fundamental theorem** says that if $f$ is continuous, then
the accumulated area up to $x$, $F(x) = \int_a^x f(t)\, dt$, has a
derivative, and that derivative is $f(x)$. The **second fundamental
theorem** says that if $F$ is any antiderivative of a continuous
function $f$, then:

$$
\int_a^b f(x)\, dx = F(b) - F(a)
$$

The first theorem says that an area grows at a rate equal to the height
of the curve. The second says that an area is the difference between two
values of an antiderivative. Together they mean that differentiation and
integration undo each other.

## What happens when the edge of an area moves?

The first theorem is easier to see if you imagine the right-hand edge of
the area moving.

### How fast does the area grow?

Take $F(x) = \int_0^x t^2\, dt = \frac{x^3}{3}$. Its derivative is
$x^2$, which is the function inside the integral. A picture shows you
why this always happens. If you move the edge a tiny distance $dx$ to
the right, you add a thin strip of height $f(x)$ and width $dx$. The
area grows by $f(x)\, dx$, so its rate of growth is $f(x)$.

The taller the curve is at the edge, the faster the area grows.

## How do you evaluate a definite integral?

The second theorem is the one you will use all the time, because it
turns the search for an area into simple arithmetic.

### How do you evaluate an integral step by step?

You want $\int_1^3 (2x + 1)\, dx$. An antiderivative is
$F(x) = x^2 + x$, so:

$$
\int_1^3 (2x + 1)\, dx = F(3) - F(1) = (9 + 3) - (1 + 1) = 12 - 2 = 10
$$

You can check it with geometry. The graph is a straight line that rises
from 3 to 7, so its average height is 5, and over a width of 2 the area
is 10.

## What does the net change theorem say?

There is a third way to say the same thing, and it is the one that
matters most in physics. If $s(t)$ is the position of an object and
$v(t)$ is its velocity, then $s'(t) = v(t)$, and so:

$$
\int_{t_1}^{t_2} v(t)\, dt = s(t_2) - s(t_1)
$$

This is the **net change theorem**. The integral of a velocity over an
interval of time is the net displacement. The same holds for every rate
and its total. The integral of an acceleration is the change in
velocity, and the integral of the rate at which a reaction uses up a
substance is the amount used up.

### How do you calculate displacement from velocity?

A car slows down with a velocity of $v(t) = 20 - 2t$ m/s for 10 seconds.
Its displacement is:

$$
\int_0^{10} (20 - 2t)\, dt = \left[20t - t^2\right]_0^{10} = 200 - 100 = 100 \text{ m}
$$

You can check it with the graph. The velocity falls in a straight line
from 20 to 0, so the area under it is a triangle with base 10 and height
20, and $\frac{1}{2} \times 10 \times 20 = 100$ m.

## What does the theorem do with the rules for derivatives?

The chain rule and the product rule are proved with limits, without any
integrals. The fundamental theorem turns each of them into a method for
integrating.

The chain rule becomes substitution,
$\int_a^b f(g(x))g'(x)\, dx = F(g(b)) - F(g(a))$, where $F$ is an
antiderivative of $f$. The product rule becomes integration by parts,
which you get by integrating the derivative of $uv$.

## Why did the proof take so long?

Newton and Leibniz reasoned with **infinitesimals**, quantities that
were smaller than any positive number and still not zero. That gave the
right answers, and for a long time nobody could say exactly what those
quantities were.

In the nineteenth century Augustin-Louis Cauchy and Karl Weierstrass
replaced them with limits. The derivative was defined as a limit of the
slopes of shorter and shorter chords, and the integral was defined
separately, as a limit of sums. The fundamental theorem could then be
proved as a statement about those two limits.

By then people had been using calculus successfully for about 150 years.
The results came first, and the full justification followed much later.

## How do the two theorems look side by side?

It helps to write them next to each other.

The first one says that if you integrate a function and then
differentiate, you get the function back. The second one says that if
you differentiate a function and then integrate, you get the change in
that function between the two ends:

$$
\frac{d}{dx}\left(\int_a^x f(t)\,dt\right) = f(x), \qquad \int_a^b f'(x)\,dx = f(b) - f(a)
$$

The second of those is the net change theorem again. If $f$ is a
position, then $f'$ is a velocity, and its integral is the displacement.

The function $F(x) = \int_a^x f(t)\,dt$ is called an **accumulation
function**. It gives you a function with whatever continuous derivative
you choose, and that is what you need to solve a differential equation
such as $y' = f(x)$ when you know one value of $y$.

## Where is calculus used in the sciences?

In physics, the net change theorem connects acceleration with velocity
and velocity with position, so it appears in almost every problem about
motion.

In engineering, the integral of a flow rate gives the volume delivered,
and the integral of the rate of heat loss gives the energy lost.

In statistics, the area under a density curve between two values is the
probability of landing between them. The second theorem gives you that
area as soon as you have an antiderivative of the density.

## Your turn

**What does the second fundamental theorem of calculus say?** If $F$ is
an antiderivative of the continuous function $f$, then
$\int_a^b f(x)\, dx = F(b) - F(a)$.

**A ball is thrown upward with a velocity of $v(t) = 20 - 10t$ m/s. How
high does it rise?** It stops rising when its velocity is zero, at
$t = 2$ s, and the height gained is
$\int_0^2 (20 - 10t)\, dt = [20t - 5t^2]_0^2 = 40 - 20 = 20$ m.

**What does the first fundamental theorem of calculus say in words?** An
accumulated area grows at a rate equal to the height of the curve at its
moving edge, so the derivative of the area is the original function.

**What is the value of $\int_0^4 e^x\, dx$?** The antiderivative of
$e^x$ is $e^x$ itself, so the answer is $e^4 - e^0 = e^4 - 1 = 53.6$.

**Why is the net change theorem so useful in mechanics?** Because the
integral of an acceleration is the change in velocity, and the integral
of a velocity is the displacement, so you can work out where an object
goes from how it accelerates.

## What to take away

The fundamental theorem of calculus has two parts. The derivative of an
accumulated area is the original function, and a definite integral is
the difference between the values of an antiderivative at the two ends.
The net change theorem says the same thing about rates, because the
integral of a rate is the change in the total. Newton and Leibniz knew
the connection in the seventeenth century, and the rigorous proof
followed in the nineteenth.
