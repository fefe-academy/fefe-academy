---
title: "The Quadratic Equation"
level: 3
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One formula solves every quadratic equation, and it is worth understanding as well as memorizing. It turns up in every branch of the sciences."
---
What is a quadratic equation? It is an equation that can be rearranged
into the standard form $ax^2 + bx + c = 0$, where $a$ is not zero. The
name comes from *quadratus*, the Latin word for square, because the
unknown is squared. A quadratic equation has two real solutions, one or
none. If you allow complex numbers it always has two, as long as you
count a repeated root twice.

The solution of such an equation is given by the **quadratic formula**:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

That single line solves every quadratic equation, and it is easier to
remember once you have seen where it comes from.

## Where does the quadratic formula come from?

The formula comes from **completing the square**. You start with
$ax^2 + bx + c = 0$, divide by $a$, and move the constant to the other
side, which gives $x^2 + \frac{b}{a}x = -\frac{c}{a}$. Then you add
$\frac{b^2}{4a^2}$ to both sides. The left side is now a perfect square,
because
$x^2 + 2\left(\frac{b}{2a}\right)x + \left(\frac{b}{2a}\right)^2 = \left(x + \frac{b}{2a}\right)^2$.

You get $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$, and taking the square root of both sides and rearranging gives the formula.

### How do you solve a quadratic with the formula?

The equation is $2x^2 - 7x + 3 = 0$. Here $a = 2$, $b = -7$ and $c = 3$,
so the discriminant is $(-7)^2 - 4(2)(3) = 49 - 24 = 25$, and the square
root of 25 is 5.

$$
x = \frac{7 \pm 5}{4}
$$

The two answers are $x = \frac{12}{4} = 3$ and $x = \frac{2}{4} = 0.5$.
Both check out, because $2(9) - 21 + 3 = 0$ and $2(0.25) - 3.5 + 3 = 0$.

## How does the discriminant decide the three cases?

The quantity under the square root is the **discriminant**,
$\Delta = b^2 - 4ac$, and it tells you what kind of answer to expect.

If $\Delta > 0$, there are two different real roots. If $\Delta = 0$,
there is one real root, which counts twice. If $\Delta < 0$, there are
no real roots, and the two roots are complex numbers.

### How do you read the discriminant of a quadratic?

The equation is $x^2 + 2x + 5 = 0$. The discriminant is $4 - 20 = -16$,
which is negative, so there are no real roots. The complex roots are
$\frac{-2 \pm 4i}{2} = -1 \pm 2i$, where $i$ is the square root of $-1$.
You can check them by multiplying: $(-1 + 2i)(-1 - 2i) = 1 + 4 = 5$,
which is the constant term, as it must be.

The word "discriminant" was coined in 1851 by the British mathematician
James Joseph Sylvester.

## How else can you solve a quadratic equation?

Two other methods lead to the same answers, and each of them shows you
something different.

**Factoring** works when the factors have simple numbers.
$x^2 - 8x + 15 = 0$ becomes $(x - 3)(x - 5) = 0$, so the roots are 3 and
5, and that is much quicker than the formula.

**Completing the square** is the method the formula comes from, and
doing it by hand once shows you how the formula works. For
$x^2 - 6x + 5 = 0$ you write $x^2 - 6x = -5$. Half of 6 is 3 and 3
squared is 9, so you add 9 to both sides:

$$
x^2 - 6x + 9 = -5 + 9 \quad \Rightarrow \quad (x - 3)^2 = 4
$$

Then $x - 3 = \pm 2$, so $x = 5$ or $x = 1$. The quadratic formula is
the same process with letters instead of numbers.

## How do you read the quadratic formula?

The formula is easier to use when you can see what its parts mean. You
can write it as $x = -\frac{b}{2a} \pm \frac{\sqrt{b^2 - 4ac}}{2a}$. The
first part is the axis of symmetry of the parabola, and the second part
is the distance from that axis to each root.

The two real roots therefore lie at equal distances on either side of
the line $x = -\frac{b}{2a}$. That is what the plus and the minus mean
on the graph.

### How do you solve a quadratic with awkward numbers?

The equation is $3x^2 - 2x - 7 = 0$. The discriminant is $4 + 84 = 88$,
and the square root of 88 is 9.38. The roots are
$\frac{2 + 9.38}{6} = 1.90$ and $\frac{2 - 9.38}{6} = -1.23$. As a
check, the two roots should be equally far from
$-\frac{b}{2a} = \frac{2}{6} = 0.33$, and both are 1.56 away from it.

## How are the two roots related?

Two facts about the roots save a lot of arithmetic, and they are known
as **Vieta's formulas**:

$$
r_1 + r_2 = -\frac{b}{a}, \qquad r_1 r_2 = \frac{c}{a}
$$

For $2x^2 - 7x + 3 = 0$ the roots must add up to $\frac{7}{2} = 3.5$ and
multiply to $\frac{3}{2} = 1.5$. The roots found above, 3 and 0.5, do
both.

### How do you build a quadratic from its roots?

You want the quadratic whose roots are 2 and $-3$. The sum is $-1$ and
the product is $-6$, so the quadratic is
$x^2 - (-1)x + (-6) = x^2 + x - 6$. Expanding $(x - 2)(x + 3)$ gives the
same result.

## What does it mean when there is no real answer?

A negative discriminant tells you something useful. In physics it often
means that what you asked about cannot happen. A ball thrown straight up
at 10 m/s climbs a little over 5 m. If you ask when it reaches 8 m, you
get the equation $4.9t^2 - 10t + 8 = 0$. Its discriminant is
$100 - 156.8 = -56.8$, and the minus sign means that the ball never gets
that high.

In quantum mechanics the roots themselves have a meaning. For a system
with only two states, the two allowed energies are the roots of a
quadratic equation.

The sign of the discriminant can also tell two kinds of behavior apart.
In a circuit with a resistor, a coil and a capacitor, a negative
discriminant means that the current swings back and forth as it dies
away. A positive one means that it dies away without swinging at all.

When the discriminant is negative, the two roots have the form $p + qi$
and $p - qi$. They are called **complex conjugates**, and they have the
same real part and opposite imaginary parts. They always come as such a
pair, because the coefficients of the equation are real numbers and
nothing in it can favor one root over the other.

## How are quadratics used in the sciences?

The quadratic equation is the algebra behind a projectile. A ball
launched at speed $u$ and angle $\theta$ over level ground lands at a
distance $R = \frac{u^2\sin 2\theta}{g}$ if you ignore air resistance,
and that formula comes from solving a quadratic for the time of flight.

Quadratics also appear in the profile of a satellite dish and in the
mirror of a telescope. In statistics, the sum of squares that a line of
best fit makes as small as possible is a quadratic function of the
line's slope and intercept. Finding its lowest point works like finding
the vertex of a parabola, and all it takes is two linear equations.

## Your turn

**What are the solutions of $x^2 - 5x + 6 = 0$?** Factoring gives
$(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.

**What is the discriminant of $4x^2 + 3x - 2$, and what does it tell
you?** It is $9 + 32 = 41$, which is positive, so there are two
different real roots.

**What is the sum of the roots of $3x^2 + 2x - 1 = 0$?** By Vieta's
formula it is $-\frac{b}{a}$, which here is $-\frac{2}{3}$.

**What are the solutions of $2x^2 + 4x + 2 = 0$?** The discriminant is
$16 - 16 = 0$, so there is a single root, $x = -1$, which counts twice.

**Why does a negative discriminant mean that a ball never reaches a
certain height?** Because the equation for the time has no real
solution, so there is no moment at which the ball is at that height.

## What to take away

Every quadratic equation is solved by
$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, a formula that comes from
completing the square. The discriminant $b^2 - 4ac$ tells you in advance
whether there are two real roots, one or none. Vieta's formulas give the
sum and the product of the roots directly from the coefficients, so you
can use them to check an answer.
