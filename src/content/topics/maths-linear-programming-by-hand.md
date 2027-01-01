---
title: "Linear Programming by Hand"
level: 5
subject: maths
unit: "L"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Limited flour, limited hours and the wish to earn as much as possible. Draw the region, test its corners and find the best plan."
---
During the Second World War, supplies had to be sent across the ocean with too few ships. How do you load them so that as much as possible arrives? The mathematicians who worked on such questions created a method that now decides airline schedules, animal feed and gasoline mixtures. With two variables, you can do it with a ruler and a pencil.

## What are the parts of the problem?

- The **decision variables**, usually $x$ and $y$: how many of each.
- The **constraints**, linear inequalities.
- The **objective function**, $F = ax + by$, which you want to maximize or minimize.

The points that satisfy all the constraints form the **feasible region**. The central theorem says: *if there is a best value, it is reached at a corner of the region.*

### Why at a corner?

The points where $F$ has a given value form a straight line. All those lines are parallel. Push the line in the direction in which $F$ grows. The last point of the region that it touches must be a corner, or a whole side if the line is parallel to it.

## How do you solve a complete problem?

*A workshop makes tables and chairs. A table needs 4 hours of carpentry and 2 of painting, and a chair needs 3 hours of carpentry and 1 of painting. There are 240 hours of carpentry and 100 of painting per week. A table gives a profit of 70 dollars and a chair of 50. The shop can sell at most 60 chairs. What should it make?*

**Step 1. Variables.** $x$: number of tables. $y$: number of chairs.

**Step 2. A table of the data.** It helps you write the constraints.

| | Table | Chair | Available |
| --- | --- | --- | --- |
| Carpentry (h) | 4 | 3 | 240 |
| Painting (h) | 2 | 1 | 100 |
| Profit (\$) | 70 | 50 | |

$$
\begin{cases} 4x + 3y \leq 240 \\ 2x + y \leq 100 \\ y \leq 60 \\ x \geq 0, \ y \geq 0 \end{cases} \qquad F = 70x + 50y
$$

**Step 3. The region.** Draw each border and find the corners by solving pairs of equations.

- $(0, 0)$ and $(50, 0)$ on the x-axis.
- $4x + 3y = 240$ with $2x + y = 100$: double the second and subtract it, $y = 40$, $x = 30$.
- $4x + 3y = 240$ with $y = 60$: $x = 15$.
- $(0, 60)$.

![The feasible region of the workshop, a polygon with corners at (0, 0), (50, 0), (30, 40), (15, 60) and (0, 60), and the line of the objective function that touches it at (30, 40).](/figures/lp-region.svg)

**Step 4. The corners.**

| Corner | $F = 70x + 50y$ |
| --- | --- |
| (0, 0) | 0 |
| (50, 0) | 3,500 |
| (30, 40) | 4,100 |
| (15, 60) | 4,050 |
| (0, 60) | 3,000 |

**Step 5. The answer.** 30 tables and 40 chairs, for a profit of 4,100 dollars per week. All the hours are used, and the limit on the chairs isn't reached.

### What if the prices change?

As long as the slope of $F$ stays between those of the two borders that meet at (30, 40), the plan doesn't change. The slopes are $-\frac{4}{3}$ and $-2$, and that of $F$ is $-\frac{7}{5}$. If the profit of a chair rose to 55 dollars, the slope would be $-1.27$, outside that range, and the best corner would become (15, 60). An optimal plan can jump suddenly with a small change of price.

## What special cases exist?

**Infinitely many solutions.** If two neighboring corners give the same value, so does the whole side between them. If the variables must be whole numbers, only the integer points of that side count.

**An unbounded region.** It is common in minimum problems, such as diets: "at least so many vitamins". The minimum exists at a corner, although there may be no maximum. Check with a few points that $F$ really grows as you move away.

**No region.** The constraints contradict each other, and there is no plan.

**A corner with fractions.** If $x$ and $y$ count objects, (12.5, 7.5) isn't an answer. Test the integer points inside the region that lie near it. Rounding blindly may leave the region or miss the best point.

## How does a minimum problem look?

*An animal needs at least 12 units of protein and 9 of fat per day. A kilogram of feed A has 2 of protein and 3 of fat, and costs 0.90 dollars. A kilogram of B has 3 of protein and 1 of fat, and costs 0.80.*

$2x + 3y \geq 12$, $3x + y \geq 9$, $x, y \geq 0$, and $F = 0.90x + 0.80y$.

Corners: (6, 0), (0, 9) and the crossing. From the second, $y = 9 - 3x$. In the first, $2x + 27 - 9x = 12$, so $x = \frac{15}{7}$ and $y = \frac{18}{7}$. The costs are 5.40, 7.20 and $\frac{13.5 + 14.4}{7} = 3.99$ dollars. The best mixture has 2.14 kg of A and 2.57 kg of B.

The region is unbounded, but both coefficients of $F$ are positive, so moving away only makes it more expensive. The minimum exists. Here fractions are fine, because feed is weighed and not counted.

## Your turn

**Why do you only need to check the corners?** The lines on which the objective function is constant are parallel. The last one that touches the region does so at a corner, or along a whole side that ends in two corners.

**What does it mean if two neighboring corners give the same best value?** All the points of the side that joins them are optimal too, so there are infinitely many solutions, unless the variables must be whole.

**Why is it useful to put the data in a table?** Each row becomes a constraint and the last one the objective function, and mistakes with units are easy to see.

**Can a problem with an unbounded region have a minimum?** Yes. If the coefficients of the function are positive, the values grow as you move away, and the minimum is at a corner.

**What do you do if the best corner has fractions and the variables are numbers of objects?** Test the points with whole coordinates inside the region that are near that corner, and choose the best.

## What to take away

Define the variables with their units, put the data in a table and write the constraints and the objective function. Draw the region, find each corner with a system and evaluate the function at all of them. The best value is at a corner, or along a side if two corners tie. Answer in words, and check that the solution makes sense when the quantities must be whole.
