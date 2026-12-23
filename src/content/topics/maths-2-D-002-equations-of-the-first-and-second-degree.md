---
title: "Equations of the First and Second Degree"
level: 2
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A linear equation has one answer and a quadratic can have two, one or none. This lesson is about solving both, and about the formula that settles every quadratic."
---


How do you solve equations of the first and second degree? In an
equation of the **first degree** the variable appears only to the first
power, and you solve it by gathering terms and dividing. In an equation
of the **second degree**, called a **quadratic**, it appears squared as
well. A quadratic can have two real solutions, one or none, and a single
formula finds them.

## What is a linear equation?

A linear equation in $x$ can always be written in the form $ax + b = 0$
with $a \ne 0$, and its solution is $x = -\frac{b}{a}$. The work is the
same as before: gather the $x$ terms on one side, gather the numbers on
the other, and divide.

### How do you solve a linear equation with fractions?

Solve $\frac{x}{3} + 2 = \frac{2x}{5} - 1$. You clear the denominators
by multiplying everything by 15, the least common multiple of 3 and 5.

$$
15 \times \frac{x}{3} + 30 = 15 \times \frac{2x}{5} - 15 \quad \Rightarrow \quad 5x + 30 = 6x - 15
$$

That gives $x = 45$. To check, the left side is $\frac{45}{3} + 2 = 17$,
and the right side is $\frac{90}{5} - 1 = 17$.

## What is a quadratic equation?

A quadratic equation can always be written in the form
$ax^2 + bx + c = 0$, with $a \ne 0$. There are three ways to solve one.
**Factoring** is quick when it works. **Completing the square** always
works, and it is where the **quadratic formula** comes from. The formula
always works as well, and all it asks of you is to put the numbers in.

Factoring means rewriting the left side as a product of two factors. A
product is zero only when one of its factors is zero, and that gives you
the two solutions.

### How do you solve a quadratic by factoring?

Solve $x^2 - 5x + 6 = 0$. You look for two numbers that multiply to give 6 and add to give minus 5, and those are minus 2 and minus 3. $x^2 - 5x + 6 = (x - 2)(x - 3)$, and setting each factor to zero gives $x = 2$ or $x = 3$.

$$
(x-2)(x-3) = 0 \quad \Rightarrow \quad x = 2 \text{ or } x = 3
$$

## What is the quadratic formula?

Many quadratics do not factor with whole numbers. The quadratic formula
handles every one of them. It is

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

The part under the square root is called the **discriminant**, written
$\Delta = b^2 - 4ac$, and it tells you how many solutions there are
before you calculate anything at all. If $\Delta > 0$ there are two
distinct real solutions, if $\Delta = 0$ there is one repeated solution,
and if $\Delta < 0$ there are no real solutions.

### How do you use the quadratic formula?

Solve $2x^2 + 3x - 5 = 0$. Here $a = 2$, $b = 3$ and $c = -5$. The discriminant is $b^2 - 4ac = 9 - 4 \times 2 \times (-5)$, which is $9 + 40$, which is 49. The square root of 49 is 7, so $x = \frac{-3 \pm 7}{4}$, and that gives $x = 1$ or $x = -2.5$.

$$
x = \frac{-3 \pm \sqrt{49}}{4} = \frac{-3 + 7}{4} = 1, \qquad \frac{-3 - 7}{4} = -2.5
$$

## How do you complete the square?

There is a third method, and it is the one that shows where the
quadratic formula comes from. The idea is to **complete the square**,
which turns the quadratic into a perfect square, so that you can take
the square root of both sides.

### How do you solve by completing the square?

Solve $x^2 + 6x - 7 = 0$. First move the 7 to the other side, which
gives $x^2 + 6x = 7$. Half of 6 is 3, and 3 squared is 9, so you add 9
to both sides.

$$
x^2 + 6x + 9 = 7 + 9 \quad \Rightarrow \quad (x+3)^2 = 16
$$

Then $x + 3 = \pm 4$, so $x = 1$ or $x = -7$. For $x^2 + bx$, the number
to add is always $\left(\frac{b}{2}\right)^2$.

## What is the shape of a quadratic?

The **parabola** is the graph of every quadratic, and the three numbers $a$, $b$ and $c$ fix its shape and its position. If $a > 0$ the parabola opens upward and has a minimum, and if $a < 0$ it opens downward and has a maximum. The vertex, the turning point, sits at

$$
x = -\frac{b}{2a}
$$

The $y$ value there is found by substituting back in.

### How do you find a quadratic's vertex?

For $y = x^2 - 4x + 1$, the vertex is at $x = \frac{4}{2 \times 1} = 2$,
and the $y$ value there is $4 - 8 + 1 = -3$. The vertex is $(2, -3)$,
which agrees with completing the square, $(x-2)^2 - 3$.

$$
V = \left(-\frac{b}{2a},\; f\left(-\frac{b}{2a}\right)\right) = (2, -3)
$$

The number of real solutions is visible in the picture too. A parabola that crosses the $x$-axis twice has two real roots, one that touches it has a repeated root, and one that misses it entirely has no real roots.

## What do the letters in the general form mean?

Both kinds of equation have a standard form, and it helps to know what
each letter in it stands for.

In both of them $x$ is the unknown and the other letters are known
numbers, but the letters do not play the same parts. In the linear
equation $ax + b = 0$, $a$ is the coefficient of $x$ and $b$ is the
constant term. In the quadratic $ax^2 + bx + c = 0$, $a$ multiplies
$x^2$, $b$ multiplies $x$, and $c$ is the constant term. In a quadratic
$a$ can never be zero, because then no square would be left.

Writing every equation in the same form means that a single formula can
solve all of them.

An equation with two unknowns, such as $y = 2x + 1$, describes a whole
line or curve. The next lesson is about finding the points that two of
them have in common.

## What are the sum and product of the roots?

A quadratic also gives you two quick facts about its roots. If the roots
are $x_1$ and $x_2$, then their **sum** is $-\frac{b}{a}$ and their
**product** is $\frac{c}{a}$. These are called **Vieta's formulas**.
They are useful when you know one root and want the other, and when you
want to check an answer.

### How do you use Vieta's formulas?

The quadratic is $x^2 - 7x + 12 = 0$, and you know that one root is 3.
The product of the roots is 12, so the other root is 12 divided by 3,
which is 4. The sum of the roots should be 7, and 3 plus 4 is 7, so both
formulas check out.

$$
x_1 x_2 = \frac{c}{a} = 12, \qquad x_1 + x_2 = -\frac{b}{a} = 7
$$

## Where does the quadratic formula come from?

The quadratic formula comes straight out of completing the square on the
general equation, and working through it once explains the discriminant.

### How do you complete the square in general?

Take $ax^2 + bx + c = 0$. Dividing by $a$ gives
$x^2 + \frac{b}{a}x + \frac{c}{a} = 0$. Move $\frac{c}{a}$ to the other
side, and add $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ to both
sides. The left side becomes $\left(x + \frac{b}{2a}\right)^2$, and the
right side becomes
$\frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}$. Taking square
roots gives $x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a}$, and
solving for $x$ gives the formula.

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

The discriminant is the part under the square root. Its sign decides how
many real solutions there are, because a negative number has no square
root among the real numbers.

## Your turn

**How many real solutions does $x^2 + 2x + 5 = 0$ have?** It has none,
because the discriminant is $4 - 20 = -16$, which is negative.

**What are the solutions of $x^2 - 9x + 20 = 0$?** It factors as
$(x-4)(x-5) = 0$, so $x = 4$ or $x = 5$.

**What is the discriminant of $3x^2 - 5x + 2$, and what does it tell
you?** It is $b^2 - 4ac = 25 - 24 = 1$, which is positive, so
$3x^2 - 5x + 2 = 0$ has two different real solutions.

**How many solutions does $x^2 + 4x + 4 = 0$ have?** It has one repeated
solution, $x = -2$, because the left side is $(x+2)^2$.

**Where is the vertex of $y = 2x^2 - 4x + 1$?** It is at
$x = \frac{4}{2 \times 2} = 1$, where $y = 2 - 4 + 1 = -1$, so the
vertex is $(1, -1)$.

## What to take away

A linear equation is solved by gathering terms and dividing, and it
always has one solution. A quadratic can be solved by factoring, by
completing the square or by the quadratic formula. The discriminant
$b^2 - 4ac$ tells you in advance how many real solutions there are, and
the vertex at $x = -\frac{b}{2a}$ is where the parabola turns.
