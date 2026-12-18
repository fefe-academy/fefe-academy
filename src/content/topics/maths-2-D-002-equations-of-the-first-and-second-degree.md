---
title: "Equations of the First and Second Degree"
level: 2
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A linear equation has one answer and a quadratic can have two, one or none. This lesson is about solving both, and about the formula that settles every quadratic."
---


How do you solve equations of the first and second degree? An equation of the **first degree** in one variable has the variable appearing only to the first power, and it has exactly one solution. An equation of the **second degree**, a **quadratic**, can have two solutions, one solution, or none at all. There is a formula that finds the solutions of any quadratic, and it is one of the great pieces of algebra.

## What is a linear equation?

A linear equation in $x$ can always be written in the form $ax + b = 0$, and the solution is $x = -b/a$. The work is the same as before: gather the $x$ terms on one side, gather the numbers on the other, divide.

### How do you solve a linear equation with fractions?

Solve $\frac{x}{3} + 2 = \frac{2x}{5} - 1$. You clear the denominators by multiplying everything by 15, which is the lowest common multiple of 3 and 5.

$$
15 \times \frac{x}{3} + 30 = 15 \times \frac{2x}{5} - 15 \quad \Rightarrow \quad 5x + 30 = 6x - 15
$$

Then $45 = x$, and the check: $15 + 2 = 17$ and $18 - 1 = 17$.

## What is a quadratic equation?

A quadratic equation can always be written in the form $ax^2 + bx + c = 0$, with $a \ne 0$. There are two ways to solve one: **factorizing**, when you can, and the **quadratic formula**, which always works.

Factoring means rewriting the left side as a product of two brackets that multiply out to give it. Then a product is zero when one of its factors is zero, and that gives you the two solutions.

### How do you solve a quadratic by factoring?

Solve $x^2 - 5x + 6 = 0$. You look for two numbers that multiply to give 6 and add to give minus 5, and those are minus 2 and minus 3. $x^2 - 5x + 6 = (x - 2)(x - 3)$, and setting each factor to zero gives $x = 2$ or $x = 3$.

$$
(x-2)(x-3) = 0 \quad \Rightarrow \quad x = 2 \text{ or } x = 3
$$

## What is the quadratic formula?

When factoring does not work, which is most of the time, the quadratic formula does. It is

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

The bit under the square root is called the **discriminant**, written $\Delta = b^2 - 4ac$, and it tells you how many solutions there are before you calculate anything at all. If $\Delta > 0$ there are two distinct real solutions, if $\Delta = 0$ there is one repeated solution, and if $\Delta < 0$ there are no real solutions.

### How do you use the quadratic formula?

Solve $2x^2 + 3x - 5 = 0$. Here $a = 2$, $b = 3$ and $c = -5$. The discriminant is $b^2 - 4ac = 9 - 4 \times 2 \times (-5)$, which is $9 + 40$, which is 49. The square root of 49 is 7, so $x = \frac{-3 \pm 7}{4}$, and that gives $x = 1$ or $x = -2.5$.

$$
x = \frac{-3 \pm \sqrt{49}}{4} = \frac{-3 + 7}{4} = 1, \qquad \frac{-3 - 7}{4} = -2.5
$$

## How do you complete the square?

There is a third method, and it is the one that shows where the quadratic formula comes from. The idea is to **complete the square**, turning the quadratic into a perfect square that you can take the square root of.

### How do you solve by completing the square?

Solve $x^2 + 6x - 7 = 0$. You add half of 6, which is 3, to both sides, and 3 squared is 9.

$$
x^2 + 6x + 9 = 7 + 9 \quad \Rightarrow \quad (x+3)^2 = 16
$$

Then $x + 3 = \pm 4$, so $x = 1$ or $x = -7$. The general rule is that you add $(b/2)^2$ to both sides, and that is exactly where the $b^2$ in the discriminant comes from.

## What is the shape of a quadratic?

The **parabola** is the graph of every quadratic, and its shape is fixed by the three numbers $a$, $b$ and $c$. If $a > 0$ the parabola opens upward and has a minimum, and if $a < 0$ it opens downward and has a maximum. The vertex, the turning point, sits at

$$
x = -\frac{b}{2a}
$$

The $y$ value there is found by substituting back in.

### How do you find a quadratic's vertex?

For $y = x^2 - 4x + 1$, the vertex $x$ is $-(-4)/(2 \times 1) = 2$, and the $y$ value is $4 - 8 + 1 = -3$. The vertex is $(2, -3)$, which agrees with completing the square, $(x-2)^2 - 3$.

$$
V = \left(-\frac{b}{2a},\; f\left(-\frac{b}{2a}\right)\right) = (2, -3)
$$

The number of real solutions is visible in the picture too. A parabola that crosses the $x$-axis twice has two real roots, one that touches it has a repeated root, and one that misses it entirely has no real roots.

## What do the letters in the general form mean?

Both kinds of equation have a standard shape, and it is worth knowing what each letter means, because the letters are the same in both.

A linear equation is $ax + b = 0$, and a quadratic is $ax^2 + bx + c = 0$. $x$ is the unknown, and $a$, $b$ and $c$ are the **coefficients**, and they are known numbers. $a$ can never be zero in a quadratic, because then it would not be a quadratic at all.

This standard form puts the unknowns in one place and the knowns in another, and it means the solution can be written as a single formula in the coefficients.

An equation in two unknowns is a curve or a line, and a system is a set of curves whose common points are the solutions. "Solving" then means finding where the curves intersect.

## What are the sum and product of the roots?

There is one more piece of information a quadratic gives you for free. If the roots are $x_1$ and $x_2$, then their **sum** is $-b/a$ and their **product** is $c/a$. These are called **Vieta's formulas**, and they are useful when you know one root and want the other, and when you want to check an answer without solving twice.

### How do you use Vieta's formulas?

The quadratic is $x^2 - 7x + 12 = 0$, and you already know from factoring that one root is 3. The product of the roots is $c/a = 12$, so the other root is 12 over 3, which is 4. The sum of the roots is $-b/a = 7$, and 3 plus 4 is 7, so both formulas check out.

$$
x_1 x_2 = \frac{c}{a} = 12, \qquad x_1 + x_2 = -\frac{b}{a} = 7
$$

## Where does the quadratic formula come from?

The quadratic formula is not a trick that was found by luck. It falls out of completing the square, and one line of that work is worth seeing because it explains the discriminant.

### How do you complete the square in general?

Take $ax^2 + bx + c = 0$. Dividing by $a$ gives $x^2 + \frac{b}{a}x + \frac{c}{a} = 0$. Then you add $\left(\frac{b}{2a}\right)^2$ to both sides, which is $\frac{b^2}{4a^2}$. The left side becomes $\left(x + \frac{b}{2a}\right)^2$ and the right side becomes $\frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}$. Taking square roots gives $x + \frac{b}{2a} = \pm\frac{\sqrt{b^2 - 4ac}}{2a}$, and solving for $x$ gives the formula.

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

The discriminant is simply the part under the square root, and its sign decides everything, because you cannot take the square root of a negative number and stay in the real numbers.

## Your turn

**How many solutions does $x^2 + 2x + 5 = 0$ have?** None, because the discriminant is $4 - 20 = -16$, which is negative.

**Solve $x^2 - 7x + 12 = 0$.** It factors as $(x-3)(x-4)$, so $x = 3$ or $x = 4$.

**What is the discriminant of $3x^2 - 5x + 2$?** $b^2 - 4ac = 25 - 24 = 1$, which is positive, so two distinct real roots.

**Solve $x^2 + 4x + 4 = 0$.** It is $(x+2)^2 = 0$, so the repeated root is $x = -2$.

**Where is the vertex of $y = 2x^2 - 4x + 1$?** At $x = -(-4)/(2 \times 2) = 1$, and $y = 2 - 4 + 1 = -1$, so the vertex is $(1, -1)$.

## What to take away

A linear equation is solved by gathering terms and dividing, and it always has one solution. A quadratic can be factored, completed into a square, or handled by the quadratic formula, which always works. The discriminant $b^2 - 4ac$ tells you in advance how many real solutions there are, and the vertex formula tells you where the parabola turns.
