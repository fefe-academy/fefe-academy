---
title: "Tangent and Normal Lines"
level: 4
subject: maths
unit: "E"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The derivative gives the slope, the function gives the point, and together they give the tangent. Solve every version of the problem, including tangents from outside."
---
A car leaves a curve on an icy road and slides off in a straight line. Which one? The **tangent** to the curve at the point where it lost its grip. And the force that kept it on the road pointed along the **normal**, perpendicular to the tangent. Both lines come from one number, the derivative.

## How do you write the two equations?

At $x = a$, the point is $(a, f(a))$ and the slope is $f'(a)$. With the point-slope form:

$$
\text{tangent:} \quad y - f(a) = f'(a)(x - a)
$$

$$
\text{normal:} \quad y - f(a) = -\frac{1}{f'(a)}(x - a)
$$

The two ingredients are easy to mix up. The function gives the **height** and the derivative gives the **slope**.

**Example.** $f(x) = \dfrac{x^2 + 3}{x + 1}$ at $x = 1$.

- Height: $f(1) = \frac{4}{2} = 2$.
- Slope: $f'(x) = \dfrac{2x(x + 1) - (x^2 + 3)}{(x + 1)^2} = \dfrac{x^2 + 2x - 3}{(x + 1)^2}$, so $f'(1) = 0$.

The tangent is horizontal, $y = 2$, and the normal is $x = 1$. At $x = 0$ the height is 3 and the slope is $-3$: the tangent is $y = -3x + 3$ and the normal $y = \frac{1}{3}x + 3$.

## What if you know the slope and not the point?

Set the derivative equal to the slope and solve for $x$.

**Example.** Where is the tangent to $f(x) = x^3 - 6x^2 + 10x$ parallel to the line $y = x + 5$?

Parallel means a slope of 1: $3x^2 - 12x + 10 = 1$, so $3x^2 - 12x + 9 = 0$, with $x = 1$ and $x = 3$. The points are (1, 5) and (3, 3), and the tangents are $y = x + 4$ and $y = x$.

The words change, but the idea is the same. "Horizontal tangent" means $f'(x) = 0$. "Perpendicular to $y = mx$" means $f'(x) = -\frac{1}{m}$. "At 45° to the axis" means $f'(x) = \tan 45° = 1$.

## What if the tangent passes through a point outside the curve?

Now the point of contact is unknown. Call its coordinate $a$, write the tangent with letters, and force it to pass through the given point.

**Example.** Find the tangents to $f(x) = x^2$ from $P(2, 3)$.

$P$ isn't on the curve, since $2^2 = 4$. The tangent at $a$ is $y - a^2 = 2a(x - a)$. Put in $x = 2$, $y = 3$:

$$
3 - a^2 = 2a(2 - a) \quad \Rightarrow \quad a^2 - 4a + 3 = 0 \quad \Rightarrow \quad a = 1, \ a = 3
$$

There are two: $y = 2x - 1$, which touches at (1, 1), and $y = 6x - 9$, which touches at (3, 9). Both pass through (2, 3).

The mistake to avoid is using $f'(2)$ as the slope. The derivative at 2 is the slope at the point (2, 4) of the curve, which has nothing to do with $P$.

![The parabola y equals x squared and the point (2, 3) below it, with the two tangents from the point, which touch the curve at (1, 1) and (3, 9).](/figures/tangents-from-point.svg)

## How do you find a function from its tangent?

A tangent gives **two** conditions: the curve passes through the point, and it has that slope there.

**Example.** Find $a$ and $b$ so that $f(x) = ax^2 + b\ln x$ has the tangent $y = 5x - 2$ at $x = 1$.

At $x = 1$ the line has a height of 3, so $f(1) = a = 3$. The slope is 5, so $f'(1) = 2a + b = 5$ and $b = -1$. The function is $f(x) = 3x^2 - \ln x$.

## What is a tangent good for?

Near the point, the curve and its tangent are almost the same. So you can replace a difficult function with a straight line:

$$
f(x) \approx f(a) + f'(a)(x - a)
$$

What is $\sqrt{26}$? Use $f(x) = \sqrt{x}$ at $a = 25$. $f(25) = 5$ and $f'(25) = \frac{1}{10}$, so $\sqrt{26} \approx 5 + 0.1 = 5.1$. The true value is 5.0990. The error is less than 0.02%.

### When is there no tangent?

At a corner. $f(x) = |x|$ has a slope of $-1$ on the left of zero and of 1 on the right, so there is no single tangent at 0. The function is continuous, but it isn't **differentiable** there. For a piecewise function to have a derivative at the border, both the heights and the slopes must agree.

## Your turn

**Which two numbers do you need to write the tangent at $x = a$?** The height of the point, $f(a)$, and the slope, $f'(a)$. The first comes from the function and the second from its derivative.

**What is the normal at a point with a horizontal tangent?** A vertical line, $x = a$. The formula with $-\frac{1}{f'(a)}$ can't be used because it would divide by zero.

**How do you find the points where the tangent is parallel to a given line?** Set the derivative equal to the slope of the line and solve for $x$. Then find the height of each point with the function.

**Why can't you use $f'(2)$ for the tangent from a point $(2, 3)$ outside the curve?** That is the slope at the point of the curve with $x = 2$. The tangent from outside touches the curve somewhere else, at a point that you have to find.

**How many conditions does a given tangent at a given point put on a function?** Two: the function has the height of the line at that point, and its derivative equals the slope of the line.

## What to take away

The tangent uses $f(a)$ as the height and $f'(a)$ as the slope, and the normal uses the slope $-\frac{1}{f'(a)}$. If the slope is given, solve $f'(x) = m$. If the tangent comes from an outside point, call the point of contact $a$ and make the line pass through the given point. A tangent also gives quick approximations near the point of contact.
