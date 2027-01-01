---
title: "Quadratic Equations, Step by Step"
level: 2
subject: maths
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Choose the fastest route for each quadratic equation, read the discriminant before you calculate, and use both solutions wisely in real problems."
---
A ball is thrown upward from the ground. Its height in meters after $t$ seconds is $h = 20t - 5t^2$. When is it 15 m high? You need $20t - 5t^2 = 15$, an equation with a square in it. It has two answers, 1 second and 3 seconds, because the ball passes that height once going up and once coming down.

An equation that can be written as $ax^2 + bx + c = 0$, with $a$ different from zero, is a **quadratic equation**. There are several ways to solve it, and part of the skill is choosing the shortest.

## When can you avoid the formula?

**If there is no $x$ term,** isolate the square. From $3x^2 - 75 = 0$ you get $x^2 = 25$, so $x = \pm 5$. Don't forget the negative solution. If the square equals a negative number, as in $x^2 = -4$, there is no real solution.

**If there is no constant,** take out $x$ as a common factor:

$$
2x^2 - 7x = 0 \quad \Rightarrow \quad x(2x - 7) = 0 \quad \Rightarrow \quad x = 0 \ \text{ or } \ x = \frac{7}{2}
$$

A product is zero only when one of its factors is zero. Dividing both sides by $x$ looks quicker, but it throws away the solution $x = 0$.

**If it factors easily,** look for two numbers. In $x^2 - 9x + 20 = 0$, the numbers $-4$ and $-5$ multiply to 20 and add up to $-9$. So $(x - 4)(x - 5) = 0$, and the solutions are 4 and 5.

## Where does the general formula come from?

For everything else there is

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

It comes from an old idea, **completing the square**. Take $x^2 + 6x - 7 = 0$ and move the 7 across: $x^2 + 6x = 7$. The left side is almost $(x + 3)^2 = x^2 + 6x + 9$. It only lacks a 9, so add 9 to both sides:

$$
(x + 3)^2 = 16 \quad \Rightarrow \quad x + 3 = \pm 4 \quad \Rightarrow \quad x = 1 \ \text{ or } \ x = -7
$$

If you do the same with the letters $a$, $b$ and $c$, the general formula comes out.

### How do you use it safely?

Solve $2x^2 = 5x + 3$. First bring everything to one side: $2x^2 - 5x - 3 = 0$. Now write down the coefficients with their signs, $a = 2$, $b = -5$, $c = -3$, and substitute:

$$
x = \frac{5 \pm \sqrt{(-5)^2 - 4(2)(-3)}}{2 \times 2} = \frac{5 \pm \sqrt{25 + 24}}{4} = \frac{5 \pm 7}{4}
$$

The solutions are $x = 3$ and $x = -\frac{1}{2}$. Most mistakes come from the signs of $b$ and $c$, and from dividing only the root by $2a$ instead of the whole top.

## What does the discriminant tell you?

The part under the root, $\Delta = b^2 - 4ac$, is the **discriminant**. It tells you how many real solutions there are before you find them.

| Discriminant | Real solutions |
| --- | --- |
| positive | two different ones |
| zero | one, counted twice |
| negative | none |

The equation $x^2 - 4x + k = 0$ has $\Delta = 16 - 4k$. It has a single solution when $k = 4$, two if $k$ is smaller and none if it is larger.

## How do you check both solutions at once?

The sum of the solutions is $-\frac{b}{a}$ and their product is $\frac{c}{a}$. In the equation above, $3 + \left(-\frac{1}{2}\right) = \frac{5}{2}$ and $3 \times \left(-\frac{1}{2}\right) = -\frac{3}{2}$, as they should be. The check takes a few seconds.

## What do you do with two solutions in a real problem?

A rectangular garden is 7 m longer than it is wide, and its area is 60 m². How wide is it?

$$
x(x + 7) = 60 \quad \Rightarrow \quad x^2 + 7x - 60 = 0 \quad \Rightarrow \quad (x + 12)(x - 5) = 0
$$

The equation gives 5 and $-12$. A width can't be negative, so the garden measures 5 m by 12 m. The equation doesn't know that $x$ is a length. You do, so the last decision is yours. With the ball, on the other hand, both solutions were good.

## Your turn

**Why does $x^2 = 49$ have two solutions while $x = \sqrt{49}$ is only 7?** The equation asks which numbers have a square of 49, and both 7 and $-7$ do. The radical sign means only the positive root.

**What goes wrong if you divide $x^2 = 5x$ by $x$?** You lose the solution $x = 0$. Dividing is allowed only when you are sure that the divisor isn't zero, so it is better to factor: $x(x - 5) = 0$.

**How many real solutions does $x^2 + 3x + 5 = 0$ have?** Its discriminant is $9 - 20 = -11$. It is negative, so there are no real solutions.

**Write a quadratic equation whose solutions are 2 and $-6$.** Multiply the factors: $(x - 2)(x + 6) = 0$, which is $x^2 + 4x - 12 = 0$.

**When should you reject a solution of a quadratic equation?** When it makes no sense in the problem, such as a negative length or a time before the start. In pure algebra both solutions are always valid.

## What to take away

If the $x$ term is missing, isolate the square. If the constant is missing, factor out $x$. Otherwise, try to factor, and use the general formula when that isn't easy. The discriminant tells you how many real solutions to expect, and the sum and product check them. In a real problem, decide at the end which solutions make sense.
