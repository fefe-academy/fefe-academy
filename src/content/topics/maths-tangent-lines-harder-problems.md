---
title: "Tangent Lines: Harder Problems"
level: 5
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Tangents from a point outside, tangents to two curves at once, and tangents that cut out a triangle. Learn to start with an unknown point of contact."
---
You're standing next to a hill, and somebody asks how high the tower behind it has to be for you to see its top. Your line of sight just grazes the hill. Where does it touch? You don't know, and that's exactly the problem. In easy tangent problems, somebody gives you the point. In the good ones, you have to find it first, and for that there's one trick that solves nearly all of them.

## The equation, and the trick

$$
y - f(a) = f'(a)(x - a) \qquad\qquad \text{normal: } y - f(a) = -\frac1{f'(a)}(x - a)
$$

The trick: if you don't know the point of contact, **call its $x$ value $a$**, write the tangent with $a$, and turn what you know into an equation for $a$.

**Example 1.** Where does $y = x^3 - 3x$ have tangents that are parallel to $y = 9x + 2$? $3a^2 - 3 = 9$, $a = \pm2$: at $(2, 2)$ and $(-2, -2)$. The tangents: $y = 9x - 16$ and $y = 9x + 16$.

## From a point outside

**Example 2.** Find the tangents to $y = x^2$ through $P(1, -3)$. $P$ isn't on the curve! The tangent at $a$: $y - a^2 = 2a(x - a)$. It has to go through $P$: $-3 - a^2 = 2a(1 - a)$, so $a^2 - 2a - 3 = 0$, $a = 3$ or $a = -1$. Two tangents: $y = 6x - 9$ and $y = -2x - 1$.

![A parabola and a point below it. Two lines through the point touch the parabola at two different places.](/figures/outsidetan.svg)

The most popular mistake: calculating $f'(1) = 2$ and taking a line through $P$ with slope 2. That line doesn't touch anything. The slope belongs to the point of contact and not to $P$.

**Example 3.** Find the line through the origin that touches $y = \ln x$. $0 - \ln a = \frac1a(0 - a) = -1$: $a = e$. Tangent: $y = \frac xe$. For $y = e^x$: $-e^a = -ae^a$: $a = 1$, $y = ex$. Both answers contain $e$, since the two curves are mirror images.

**Example 4.** And from a point on the curve? $y = x^3$, through $(1, 1)$: $1 - a^3 = 3a^2(1 - a)$: $2a^3 - 3a^2 + 1 = (a - 1)^2(2a + 1) = 0$. Besides $a = 1$, there's $a = -\frac12$: a line that passes through $(1, 1)$ but touches the curve somewhere else. So "the tangent **at** the point" and "the tangent **through** the point" aren't the same.

## Two curves, one line

**Example 5.** Find the common tangents of $y = x^2$ and $y = -x^2 + 4x - 4$. At $a$ on the first: $y = 2ax - a^2$. Put this into the second: $x^2 + (2a - 4)x + 4 - a^2 = 0$. Touching means that the discriminant's zero: $(2a - 4)^2 - 4(4 - a^2) = 8a^2 - 16a = 0$: $a = 0$ or $a = 2$. The lines are $y = 0$ and $y = 4x - 4$.

**Example 6.** Two curves **touch** each other at a point if they've got the same height and the same slope there. For which $k$ does $y = e^x$ touch $y = kx^2$ for $x > 0$? $e^a = ka^2$ and $e^a = 2ka$: $a^2 = 2a$, $a = 2$, $k = \frac{e^2}4 = 1.85$.

**Example 7.** At what angle do $y = x^2$ and $y = \sqrt x$ cross at $(1, 1)$? Slopes 2 and $\frac12$: $\tan\alpha = \left|\frac{2 - 0.5}{1 + 2\cdot0.5}\right| = 0.75$: $\alpha = 36.9^\circ$. At the origin, one's horizontal and the other one's vertical: $90^\circ$.

## The triangle under a tangent

**Example 8.** The tangent to $y = \frac1x$ at $a > 0$ makes a triangle with the axes. $y = -\frac x{a^2} + \frac2a$: it cuts the axes at $2a$ and $\frac2a$. Area: $\frac12\cdot2a\cdot\frac2a = 2$. It doesn't depend on $a$! Wherever you put the tangent, the triangle has the same area.

![Several tangents to the curve one over x, each cutting off a triangle with the axes. All the triangles have the same area.](/figures/hyptriangles.svg)

**Example 9.** For $y = 4 - x^2$ in the first quadrant, which tangent makes the **smallest** triangle? $y = -2ax + 4 + a^2$: it cuts at $\frac{4 + a^2}{2a}$ and $4 + a^2$. $A(a) = \frac{(4 + a^2)^2}{4a}$. $A' = 0$: $4a^2 = 4 + a^2$, $a = \frac2{\sqrt3} = 1.15$. Area: $\frac{(16/3)^2}{4\cdot1.155} = 6.16$.

## Finding the function

**Example 10.** $f(x) = ax^3 + bx^2 + cx$ touches $y = x$ at the origin and $y = 9x - 16$ at $x = 2$. $c = 1$. $f(2) = 8a + 4b + 2 = 2$, $f'(2) = 12a + 4b + 1 = 9$. Subtract: $4a = 8$: $a = 2$, $b = -4$. Each tangent gives you **two** pieces of information, a point and a slope.

**Example 11.** The tower. The hill has the shape $y = 50 - \frac{x^2}{50}$, and you're at $(-60, 0)$. Tangent at $a$: $-\left(50 - \frac{a^2}{50}\right) = -\frac a{25}(-60 - a)$. So $-2500 + a^2 = 2a(60 + a)$, $a^2 + 120a + 2500 = 0$, $a = -60 + \sqrt{1100} = -26.8$. The slope's 1.07. A tower at $x = 60$ has to be higher than $1.07\cdot120 = 129$.

| You know | Equation for $a$ |
| --- | --- |
| the slope $m$ | $f'(a) = m$ |
| a point $(p, q)$ outside | $q - f(a) = f'(a)(p - a)$ |
| it touches another curve, too | same $y$, same slope |
| parallel to a chord | $f'(a) = $ slope of the chord |
| perpendicular to a line with slope $m$ | $f'(a) = -\frac1m$ |

## Your turn

**You want the tangent through a point that isn't on the curve. What's the first step?** Call the point of contact $(a, f(a))$ and write the tangent with $a$.

**How many pieces of information does "touches $y = 3x + 1$ at $x = 2$" give?** Two: $f(2) = 7$ and $f'(2) = 3$.

**When do two curves touch each other?** When they have the same value and the same derivative at a point.

**What's the slope of the normal if the tangent has slope $\frac{2}{3}$?** $-\frac{3}{2}$.

**Can the tangent at a point of a curve cut the curve again elsewhere?** Yes, for example with $y = x^3$.

## What to take away

If you don't know where it touches, call the place a. Write the tangent with a, and let the condition tell you what a is.
