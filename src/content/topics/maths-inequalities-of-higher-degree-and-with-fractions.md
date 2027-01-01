---
title: "Inequalities of Higher Degree and with Fractions"
level: 3
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Factor, mark the roots on a line, and find the sign in each piece. One table solves every inequality with products and quotients."
---
Is $(x - 1)(x - 4)(x + 2)$ positive for $x = 2.7$? You don't have to multiply anything. The first factor's positive, the second's negative, the third's positive. So the product's negative. Done. You didn't even need the 2.7, only where it lies. That's the idea behind this whole lesson.

## Signs can only change at the roots

A polynomial doesn't jump. To get from positive to negative, it has to pass through zero. So between two neighboring roots, it always keeps the same sign. Find the roots, and you only have to test one number in each piece.

**Example 1.** $(x + 2)(x - 1)(x - 4) > 0$. The roots are $-2$, 1 and 4. They cut the line into four pieces:

| | $x < -2$ | $-2$ to 1 | 1 to 4 | $x > 4$ |
| --- | --- | --- | --- | --- |
| $x + 2$ | − | + | + | + |
| $x - 1$ | − | − | + | + |
| $x - 4$ | − | − | − | + |
| product | − | **+** | − | **+** |

We want the plus: $(-2, 1) \cup (4, +\infty)$. The ends don't belong to it, since there the product's zero.

![The graph of the product of x plus 2, x minus 1 and x minus 4. The parts above the axis are green and the parts below are pink, and the sign changes at each of the three roots.](/figures/signchart.svg)

## The method

1. Bring everything to **one side**, so that there's a 0 on the other.
2. **Factor** it.
3. Mark the roots on a line.
4. Find the sign in each piece with the table or with a test number.
5. Write down the pieces you want. With $\le$ or $\ge$, the roots belong to them.

**Example 2.** $x^3 \le 4x$. Don't divide by $x$! It could be negative, and then the sign would have to turn. Bring it over: $x^3 - 4x \le 0$, $x(x - 2)(x + 2) \le 0$. Roots $-2, 0, 2$. Test $x = 1$: $-3$, negative. At simple roots, the sign changes each time. So from the left: −, +, −, +. Solution: $(-\infty, -2] \cup [0, 2]$.

**Example 3.** A double root doesn't change the sign. $(x - 3)^2(x + 1) > 0$: the square's never negative. So it's positive for all $x > -1$, except at 3, where it's zero: $(-1, 3) \cup (3, +\infty)$.

**Example 4.** A factor without roots can be left out, because it always has the same sign. $(x^2 + 1)(x - 5) < 0$ is simply $x < 5$.

## With fractions

A quotient has the same sign as a product. So the same table works. There's only one difference: where the **denominator's** zero, the fraction doesn't exist. Those points never belong to the solution, not even with $\le$.

**Example 5.** $\frac{x - 3}{x + 1} \le 0$. Borders: 3 (top) and $-1$ (bottom). Test 0: $-3$. Negative, so that's the piece: $(-1, 3]$. The 3's allowed, the $-1$ isn't.

**Example 6.** $\frac{2x + 1}{x - 2} > 1$. The great temptation is to multiply by $x - 2$. Don't! You don't know if it's positive. Bring the 1 over:

$$
\frac{2x + 1}{x - 2} - 1 > 0 \quad \Rightarrow \quad \frac{x + 3}{x - 2} > 0
$$

Borders $-3$ and 2. Outside is positive: $(-\infty, -3) \cup (2, +\infty)$. If you'd multiplied, you'd have gotten only $x > -3$, and that would be wrong: for $x = 0$, the fraction's $-\frac 12$, and that isn't greater than 1.

**Example 7.** $\frac{x^2 - 5x + 6}{x^2 - 1} \ge 0$. Factor: $\frac{(x - 2)(x - 3)}{(x - 1)(x + 1)}$. Borders: $-1, 1, 2, 3$. For $x > 3$, everything's positive. Going left, the sign changes at each border: +, −, +, −, + . Solution: $(-\infty, -1) \cup (1, 2] \cup [3, +\infty)$.

**Example 8.** $x + \frac 4x \ge 5$. Everything on one side: $\frac{x^2 - 5x + 4}{x} \ge 0$, so $\frac{(x - 1)(x - 4)}{x} \ge 0$. Borders 0, 1, 4: signs −, +, −, +. Solution: $(0, 1] \cup [4, +\infty)$.

## A fast way, and a check

If all the factors look like $x - a$ and each appears once, then far on the right, it's always plus. From there, go left and change the sign at every border. At a double one, you don't change it. That's called the **snake**. It takes ten seconds. But it only works if every $x$ has a plus in front of it. So write $(2 - x)$ as $-(x - 2)$ first, and turn the whole inequality around.

Then test one number from your solution. It costs nothing, and it finds the mistake with the forgotten minus every time.

You'll need this method again and again. Whenever somebody asks where a function grows, where a root exists or where a company makes money, there's a sign table behind the answer.

## Your turn

**Why don't you multiply by $x - 2$?** Because you don't know its sign, and a negative one would turn the inequality around.

**Where can a polynomial change its sign?** Only at its roots.

**Does the sign change at $x = 3$ in $(x - 3)^2$?** No. A square's positive on both sides.

**Solve $\frac{1}{x} > 0$.** $x > 0$. The sign of the fraction is the sign of the denominator.

**Does $x = -1$ belong to the solution of $\frac{x}{x + 1} \le 0$?** No, the denominator's zero there. The solution's $(-1, 0]$.

## What to take away

One side zero, factor, mark the borders, and find the sign of each piece. Zeros of a denominator are always left out.
