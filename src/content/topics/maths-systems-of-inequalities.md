---
title: "Systems of Inequalities"
level: 3
subject: maths
unit: "E"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Several conditions at once cut the plane into regions. Draw each border, shade the right side, and the points that survive are your answer."
---
A phone plan allows at most 10 hours of calls and videos per week, and you want at least twice as many hours of video as of calls. Which combinations are possible? There isn't a single answer but a whole region of them, and a drawing shows it better than any formula.

## How do you solve a system with one unknown?

Solve each inequality on its own, and keep the numbers that satisfy all of them. That common part is the **intersection**, written with the symbol $\cap$.

$$
\begin{cases} 2x - 3 \leq 7 \\ 4 - x < 6 \end{cases} \quad \Rightarrow \quad \begin{cases} x \leq 5 \\ x > -2 \end{cases} \quad \Rightarrow \quad (-2, 5]
$$

Draw both rays on a number line, one above the other. The solution is the stretch where they overlap. If they don't overlap, as with $x < 1$ and $x > 4$, the system has no solution.

A double inequality is a system in disguise. In $1 \leq 3 - 2x < 9$, work on the three parts at once: subtract 3 to get $-2 \leq -2x < 6$, and divide by $-2$ to get $1 \geq x > -3$. The solution is $(-3, 1]$.

## What does an inequality with two unknowns look like?

The equation $x + 2y = 6$ is a straight line. It splits the plane in two, and in each half $x + 2y$ is either always larger or always smaller than 6. So the solution of $x + 2y \leq 6$ is a **half-plane**.

To draw it:

1. Draw the line. Two points are enough. With $x = 0$, $y = 3$, and with $y = 0$, $x = 6$.
2. Choose a test point that isn't on the line. The origin is the most comfortable: $0 + 0 \leq 6$ is true.
3. Shade the side of the test point if it works, or the other side if it doesn't.
4. If the sign is $\leq$ or $\geq$, the line belongs to the solution and is drawn solid. If it is $<$ or $>$, draw it dashed.

### Is it always the side above for "greater than"?

Only if the inequality is solved for $y$. $y > 2x - 1$ is the region above the line. But $2x - y > 1$ is the same as $y < 2x - 1$, the region below. The test point never lies, so use it.

## How do you draw the solution of a system?

Draw all the half-planes on the same axes. The region covered by every one of them is the **feasible region**.

$$
\begin{cases} x + 2y \leq 6 \\ x - y \leq 3 \\ x \geq 0, \ y \geq 0 \end{cases}
$$

The last two conditions keep you in the first quadrant. The region is a polygon with four corners. You find each corner by solving the system of its two borders:

- $x = 0$ and $y = 0$: (0, 0)
- $y = 0$ and $x - y = 3$: (3, 0)
- $x - y = 3$ and $x + 2y = 6$: subtract to get $3y = 3$, so $y = 1$ and $x = 4$: (4, 1)
- $x = 0$ and $x + 2y = 6$: (0, 3)

![The region x plus 2y at most 6, x minus y at most 3 in the first quadrant, a polygon with corners at (0, 0), (3, 0), (4, 1) and (0, 3).](/figures/feasible-region.svg)

### How do you know which crossings are real corners?

Two borders may cross outside the region. The lines $x = 0$ and $x - y = 3$ meet at $(0, -3)$, but that point fails $y \geq 0$. Check every crossing against all the conditions before you call it a corner.

Regions can also be unbounded. With $x + y \geq 4$, $x \geq 0$ and $y \geq 0$, the solution stretches out to infinity.

## How do you turn a situation into a system?

A bakery makes white and whole-wheat loaves. A white loaf takes 300 g of white flour and 20 minutes of oven time. A whole-wheat loaf takes 100 g of white flour and 30 minutes. There are 6 kg of white flour and 15 hours of oven time for the day.

Name the unknowns with care: $x$ is the **number of** white loaves, and $y$ is the number of whole-wheat loaves. Use the same units on both sides of each condition:

$$
\begin{cases} 300x + 100y \leq 6{,}000 \\ 20x + 30y \leq 900 \\ x \geq 0, \ y \geq 0 \end{cases} \quad \Rightarrow \quad \begin{cases} 3x + y \leq 60 \\ 2x + 3y \leq 90 \\ x \geq 0, \ y \geq 0 \end{cases}
$$

The corners are (0, 0), (20, 0), $\left(\frac{90}{7}, \frac{150}{7}\right)$ and (0, 30). Can the bakery make 15 of each? $45 + 15 = 60$ and $30 + 45 = 75$, so yes, with all the white flour used and some oven time left.

Finding the point of the region that earns the most money is the next step, and it always starts from this drawing.

## Your turn

**What is the solution of a system of inequalities with one unknown?** It is the set of numbers that satisfy all the inequalities at once, the stretch where all the individual solutions overlap.

**How do you decide which side of the line to shade?** Test a point that isn't on the line, usually the origin. If it satisfies the inequality, shade its side, and otherwise shade the opposite one.

**What is the difference between a solid border and a dashed one?** A solid border belongs to the solution, for the signs $\leq$ and $\geq$. A dashed one doesn't, for the signs $<$ and $>$.

**How do you find the corners of the region exactly?** Solve the system of equations formed by the two borders that meet there, and check that the point satisfies all the other conditions.

**Can a system of inequalities have no solution?** Yes. If the half-planes have no common part, as with $x + y > 5$ and $x + y < 2$, no point satisfies all of them.

## What to take away

With one unknown, solve each inequality and keep the common part. With two, each inequality is a half-plane: draw its border, test a point and shade. The region that satisfies all the conditions is a polygon or an unbounded piece of the plane, and its corners come from solving pairs of borders. To model a situation, name the unknowns clearly and keep the units consistent.
