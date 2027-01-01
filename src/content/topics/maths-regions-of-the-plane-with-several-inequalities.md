---
title: "Regions of the Plane with Several Inequalities"
level: 4
subject: maths
unit: "B"
order: 9
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One inequality is half a plane. Several together cut out a shape, and at its corners hide the best decisions. A first taste of planning with lines."
---
A bakery makes bread and cakes. There's flour for so much, oven time for so much, and the baker refuses to work on Sundays. Each of these rules forbids something. What's left is a region in the plane, and every point in it is a plan for the day: so many loaves, so many cakes. Which plan brings in the most money? It turns out that you'll only have to look at the corners.

## Half a plane

A line $ax + by = c$ cuts the plane into two halves. In one of them, $ax + by < c$, and in the other, $ax + by > c$.

1. Draw the line: **solid** for $\le$ and $\ge$, **dashed** for $<$ and $>$.
2. Try a point that isn't on it. The origin is the easiest.
3. True? Then it's the side with this point. False? The other one.

**Example 1.** $2x + y \le 6$: the line goes through $(3, 0)$ and $(0, 6)$. The origin: $0 \le 6$, true. So everything on the side of the origin, with the line.

**Example 2.** $y > 2x$: the line goes through the origin, so you've got to try something else: $(0, 1)$: $1 > 0$. True: above, without the line.

![Two half planes: on the left, the region below a solid line, and on the right, the region above a dashed line.](/figures/halfplanes.svg)

## Several at once

**Example 3.** $\begin{cases} x \ge 0, \ y \ge 0 \\ x + y \le 5 \\ x + 3y \le 9 \end{cases}$. The first two leave you with the first quadrant. The corners are where two borders meet: $(0, 0)$, $(5, 0)$, $(0, 3)$ and the crossing of $x + y = 5$ and $x + 3y = 9$: $2y = 4$: $(3, 2)$.

![A four-sided region in the first quadrant with its corners 0 0, 5 0, 3 2 and 0 3. Two lines form its upper border.](/figures/bakeregion.svg)

Careful: $x + y = 5$ and the $y$-axis also meet, at $(0, 5)$. But there, $x + 3y = 15 > 9$. This corner lies outside. Check every corner with **all** of the inequalities.

**Example 4.** A region can be **unbounded**: $x + y \ge 4$, $x \ge 0$, $y \ge 1$ goes on forever. Or **empty**: $x + y \le 2$ and $x + y \ge 5$.

**Example 5.** Backward: a triangle with the corners $(0, 0)$, $(4, 0)$ and $(4, 4)$. Borders: $y = 0$, $x = 4$, $y = x$. An inner point is $(3, 1)$: $y \ge 0$, $x \le 4$, $y \le x$.

## The best corner

**Example 6.** The bakery. One tray of bread ($x$) needs 1 hour of oven and 1 kg of butter, and one tray of cakes ($y$) needs 1 hour and 3 kg. There are 5 hours and 9 kg. That's exactly the region from Example 3. Bread brings in 20 dollars a tray, and cakes 30. So $P = 20x + 30y$.

| Corner | $P$ |
| --- | --- |
| $(0, 0)$ | 0 |
| $(5, 0)$ | 100 |
| $(3, 2)$ | **120** |
| $(0, 3)$ | 90 |

Three trays of bread and two of cakes. Neither "only the more expensive one" nor "only the one you can make the most of" is the best.

**Why is it a corner?** All the plans with a profit of 60 are on the line $20x + 30y = 60$. Those with 90 are on a parallel line, farther out. So push this line outward, as far as you can. The last point of the region that it still touches is a corner. Or, if it happens to be parallel to a side, then a whole side with two corners.

![The same region with parallel dashed lines of equal profit. The farthest one only touches the region at the corner 3 2.](/figures/pushline.svg)

**Example 7.** If cakes only brought in 20 dollars: $P = 20x + 20y$ is 100 at $(5, 0)$ and also at $(3, 2)$. So all the points in between are equally good.

**Example 8.** A minimum: you want to eat at least 60 g of protein and 90 g of carbohydrates from two foods. Per portion, A has 10 g and 30 g, and B has 15 g and 10 g. A costs 2 and B costs 1.50. $10x + 15y \ge 60$, $30x + 10y \ge 90$. Corners: $(6, 0)$: 12. $(0, 9)$: 13.5. The crossing: $x = 2.14$, $y = 2.57$: 8.14. So that's the cheapest one.

If you can only buy whole portions, try the whole-number points nearby: $(3, 2)$: 9, and it's enough: $60$ and $110$. 

## Curved borders

**Example 9.** $y \ge x^2$ and $y \le x + 2$: everything above the parabola and below the line. They meet at $x = -1$ and $x = 2$. Later, you'll calculate the area of a shape like this. It's 4.5.

**Example 10.** $x^2 + y^2 \le 9$ and $y \ge 1$: a cap cut off from a disc. And $1 \le x^2 + y^2 \le 4$ is a ring. Its area: $4\pi - \pi = 3\pi$. The distance to the origin is all it's about.

**Example 11.** How many points with whole coordinates are in the region of Example 3? Row by row: $y = 0$: 0 to 5, six; $y = 1$: $x \le 4$, five; $y = 2$: $x \le 3$, four; $y = 3$: only 0, one. So 16 possible plans for whole trays. Small enough to try them all, but a real company has thousands of products, and there, the corners save everything.

## Your turn

**How do you find out which side of a line you need?** Put in a point that isn't on the line, such as the origin.

**What does a dashed border mean?** The points on it don't belong to the region.

**Where's the best plan of a linear problem?** At a corner, or along a whole side.

**Is $(2, 3)$ in $x + 2y \le 7$?** No. $2 + 6 = 8 > 7$.

**Are all the crossings of the borders corners?** No. Only those that satisfy all of the other inequalities, too.

## What to take away

Each inequality is half of the plane, and together they leave a region. Find its corners, check them with all the conditions, and compare them: the best one is always among them.
