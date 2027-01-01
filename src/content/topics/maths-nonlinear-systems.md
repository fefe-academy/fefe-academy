---
title: "Nonlinear Systems"
level: 3
subject: maths
unit: "D"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A line can miss a parabola, touch it or cut it twice. Solve the system by substitution, elimination or a change of variable, and let the drawing check you."
---
Two numbers add up to 15 and their product is 54. You have two unknowns and two equations, but one of them isn't linear, because the unknowns are multiplied. Such a **nonlinear system** can have no solutions, one, two or more. Its graph explains why.

## How do you solve a system with one linear equation?

Use the linear one to isolate a letter, and substitute in the other.

$$
\begin{cases} x + y = 15 \\ xy = 54 \end{cases} \quad \Rightarrow \quad y = 15 - x \quad \Rightarrow \quad x(15 - x) = 54 \quad \Rightarrow \quad x^2 - 15x + 54 = 0
$$

The solutions are $x = 6$ and $x = 9$. Go back to the linear equation for the partner of each: with $x = 6$, $y = 9$, and with $x = 9$, $y = 6$. The solutions are **pairs**, (6, 9) and (9, 6). Giving a loose list of numbers would leave the job half done.

## What does the graph tell you?

Each equation is a curve, and the solutions are the points where the curves cross.

Take the line $y = 2x - 1$ and the parabola $y = x^2 - 2x + 2$. At a crossing both have the same $y$:

$$
x^2 - 2x + 2 = 2x - 1 \quad \Rightarrow \quad x^2 - 4x + 3 = 0 \quad \Rightarrow \quad x = 1, \ x = 3
$$

They cross at (1, 1) and (3, 5). The discriminant of that quadratic decides everything. If it is positive the line cuts the curve twice, if it is zero the line is **tangent**, and if it is negative they never meet.

![The parabola y equals x squared minus 2x plus 2 and the line y equals 2x minus 1, which cross at the points (1, 1) and (3, 5).](/figures/line-parabola.svg)

### How do you find a tangent line this way?

For which $k$ is the line $y = 2x + k$ tangent to that parabola? Set them equal: $x^2 - 4x + 2 - k = 0$. The discriminant must be zero: $16 - 4(2 - k) = 0$, so $k = -2$. The point of contact has $x = 2$ and $y = 2$.

## When should you use elimination?

When both equations contain the same squares, combine them.

$$
\begin{cases} x^2 + y^2 = 25 \\ x^2 - y^2 = 7 \end{cases}
$$

Add them: $2x^2 = 32$, so $x = \pm 4$. Subtract: $2y^2 = 18$, so $y = \pm 3$. Any choice of signs works, and there are four solutions: $(4, 3)$, $(4, -3)$, $(-4, 3)$ and $(-4, -3)$. They are the crossings of a circle and a hyperbola.

If the numbers don't match, multiply first, as with linear systems.

## When does a change of variable help?

If the unknowns appear only inside $\frac{1}{x}$, $2^x$ or $\log x$, give those a new name, and the system becomes linear.

$$
\begin{cases} 2^x + 3^y = 17 \\ 2^{x + 1} - 3^y = 7 \end{cases}
$$

Let $a = 2^x$ and $b = 3^y$. Then $a + b = 17$ and $2a - b = 7$. Adding gives $3a = 24$, so $a = 8$ and $b = 9$. Therefore $x = 3$ and $y = 2$.

### And with logarithms?

In the system $\log x + \log y = 3$ and $\log x - \log y = 1$, add the equations: $2\log x = 4$, so $x = 100$. Then $\log y = 1$ and $y = 10$. You could also condense both: $xy = 1{,}000$ and $\frac{x}{y} = 10$.

## How do these systems appear in practice?

A rectangular screen has a diagonal of 65 cm, and its perimeter is 178 cm. What are its sides?

$$
x + y = 89 \qquad x^2 + y^2 = 65^2 = 4{,}225
$$

Here is a trick that avoids the substitution. Square the first: $x^2 + 2xy + y^2 = 7{,}921$. Subtract the second: $2xy = 3{,}696$, so $xy = 1{,}848$. Now you need two numbers with a sum of 89 and a product of 1,848. They solve $t^2 - 89t + 1{,}848 = 0$, which gives 56 and 33. The screen measures 56 by 33 cm.

In every problem, check whether negative values or repeated pairs make sense. For the sides of a screen, (56, 33) and (33, 56) are the same object.

## Your turn

**Why must the solutions of a system be given as pairs?** Each value of $x$ belongs to a particular value of $y$. Mixing them would give points that satisfy one equation and fail the other.

**What does it mean if the quadratic equation you reach has a negative discriminant?** The system has no real solutions, and the two curves don't meet at any point.

**How would you begin with $x^2 + y^2 = 13$ and $x - y = 1$?** Isolate $x = y + 1$ in the linear equation and substitute it in the other. You get $2y^2 + 2y - 12 = 0$, with $y = 2$ and $y = -3$.

**When is a line tangent to a parabola?** When the system has exactly one solution. The discriminant of the equation you get by setting them equal is then zero.

**Which change of variable makes $\frac{1}{x} + \frac{2}{y} = 4$, $\frac{3}{x} - \frac{1}{y} = 5$ linear?** Use $a = \frac{1}{x}$ and $b = \frac{1}{y}$. The system becomes $a + 2b = 4$ and $3a - b = 5$. At the end, take the reciprocals.

## What to take away

If one equation is linear, isolate a letter there and substitute. If both contain squares, eliminate by adding or subtracting. If the unknowns hide inside reciprocals, powers or logarithms, rename those. The solutions are pairs, and they are the points where the two graphs cross. A discriminant of zero means that they touch.
