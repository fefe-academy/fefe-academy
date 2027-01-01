---
title: "Optimization"
level: 5
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The best shape, the shortest path, the largest profit. Five worked problems, from boxes to light rays, with the method that solves all of them."
---
Bees build hexagonal cells, soap bubbles are round, and light always takes the fastest route. Nature seems to look for the best solution, and calculus is the tool that finds it. In an **optimization** problem you decide what "best" means, write it as a function of one variable and look for its maximum or minimum. The derivative does the easy part. The hard part is writing the function.

## What is the method?

1. **Draw** and give a name to each quantity.
2. **Write the objective**, what you want to maximize or minimize.
3. **Write the constraint** and use it to leave one variable.
4. **Find the domain** of that variable.
5. **Differentiate**, solve $f' = 0$, and keep the solutions in the domain.
6. **Justify** that it is a maximum or a minimum, with $f''$, with the sign of $f'$, or by comparing with the ends.
7. **Answer** the question, with units.

Steps 4 and 6 are the ones people skip, and the ones that separate a good solution from a lucky one.

## How do you optimize a design?

**Problem 1.** A window is a rectangle with a semicircle on top. Its perimeter is 6 m. Which dimensions let in the most light?

Let $r$ be the radius and $h$ the height of the rectangle. The base is $2r$. Constraint: $2r + 2h + \pi r = 6$, so $h = \dfrac{6 - (2 + \pi)r}{2}$. Objective:

$$
A = 2rh + \frac{\pi r^2}{2} = 6r - (2 + \pi)r^2 + \frac{\pi r^2}{2} = 6r - \left(2 + \frac{\pi}{2}\right)r^2
$$

$A' = 6 - (4 + \pi)r = 0$, so $r = \dfrac{6}{4 + \pi} = 0.840$ m. $A'' < 0$, so it is a maximum. Then $h = \dfrac{6 - 5.1416 \times 0.840}{2} = 0.840$ m. The height of the rectangle equals the radius.

## How do you use a square root?

**Problem 2.** Which point of the parabola $y = x^2$ is closest to $P(0, 2)$?

The distance is $d = \sqrt{x^2 + (x^2 - 2)^2}$. A root is smallest when its content is smallest, so **minimize the square**:

$$
D = x^2 + (x^2 - 2)^2 = x^4 - 3x^2 + 4 \quad \Rightarrow \quad D' = 4x^3 - 6x = 2x(2x^2 - 3) = 0
$$

$x = 0$ or $x = \pm\sqrt{1.5}$. $D'' = 12x^2 - 6$ is $-6$ at 0, a local maximum, and 12 at the others, minima. The closest points are $(\pm 1.22, 1.5)$, at a distance of $\sqrt{1.75} = 1.32$. The vertex, which looks closest, is 2 away.

## How do you find the largest profit?

**Problem 3.** A theater sells 400 tickets at 12 dollars. For each dollar that the price rises, 20 fewer people come. Which price gives the largest income?

Let $x$ be the number of dollars of the increase. The income is price times people:

$$
I(x) = (12 + x)(400 - 20x) = 4{,}800 + 160x - 20x^2
$$

$I' = 160 - 40x = 0$, so $x = 4$. The price is 16 dollars, 320 people come, and the income is 5,120 dollars instead of 4,800. The domain is $0 \leq x \leq 20$, and the parabola opens downward.

## What if the maximum is at an end?

**Problem 4.** A wire 100 cm long is cut in two. One piece forms a square and the other a circle. How do you cut it to have the smallest total area? And the largest?

Let $x$ be the piece for the circle. $r = \dfrac{x}{2\pi}$, and the side is $\dfrac{100 - x}{4}$:

$$
A(x) = \frac{x^2}{4\pi} + \frac{(100 - x)^2}{16} \qquad 0 \leq x \leq 100
$$

$$
A' = \frac{x}{2\pi} - \frac{100 - x}{8} = 0 \quad \Rightarrow \quad x = \frac{100\pi}{4 + \pi} = 44.0 \text{ cm}
$$

$A'' > 0$, so this is the **minimum**, with an area of 350 cm². There is no other critical point, so the maximum must be at an end: $A(0) = 625$ and $A(100) = 796$. The largest area comes from using all the wire for the circle, without cutting.

## Why does light bend?

**Problem 5.** Light goes from a point $A$ in the air to a point $B$ in the water by the **fastest** path. In the air it moves at $v_1$ and in the water at $v_2$. If $A$ is at a height $a$, $B$ at a depth $b$, and the horizontal distance is $d$, the time is

$$
t(x) = \frac{\sqrt{a^2 + x^2}}{v_1} + \frac{\sqrt{b^2 + (d - x)^2}}{v_2}
$$

$$
t'(x) = \frac{x}{v_1\sqrt{a^2 + x^2}} - \frac{d - x}{v_2\sqrt{b^2 + (d - x)^2}} = 0
$$

Look at the drawing: $\dfrac{x}{\sqrt{a^2 + x^2}}$ is the sine of the angle with the vertical in the air, and the other fraction is the sine in the water. So

$$
\frac{\sin\theta_1}{v_1} = \frac{\sin\theta_2}{v_2}
$$

It is the law of refraction, which you may know from optics. A lifeguard who runs faster than they swim should follow it too.

## Your turn

**What is the difference between the objective and the constraint?** The objective is the quantity you want to make as large or as small as possible. The constraint is the condition that links the variables and lets you leave only one.

**Why can you minimize the square of a distance instead of the distance?** The square root is an increasing function, so both are smallest at the same point, and the square is much easier to differentiate.

**Where can the absolute maximum of a function on a closed interval be?** At a critical point inside or at one of the ends, so you must compare all those values.

**How do you justify that a critical point is a minimum?** With $f'' > 0$ at the point, or by showing that $f'$ changes there from negative to positive.

**Why do you need the domain of the variable?** It discards solutions without meaning, such as negative lengths, and tells you which ends have to be compared.

## What to take away

Draw, name, write the objective, and use the constraint to leave one variable. Find the domain, solve $f' = 0$ and justify the kind of extreme. When the interval is closed, compare with the ends, because the best solution may be there. To minimize a distance, minimize its square. Finish by answering in words and with units.
