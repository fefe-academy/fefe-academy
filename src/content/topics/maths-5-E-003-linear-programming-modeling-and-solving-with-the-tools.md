---
title: "Linear Programming: Modeling and Solving with the Tools"
level: 5
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Optimize something subject to limits, with everything in straight lines. And the answer is always at a corner of the region, which makes it findable by hand."
---
And **linear programming** is the technique of optimizing a linear objective function subject to linear equality and linear inequality constraints. And in plain words it is the mathematics of getting the best possible result out of a situation where several things have to be balanced and none of them can be bent.

And a factory that makes two products, with limited labor, limited material and a limited market, is the standard example. And the surprising and very useful fact is that the answer is always at a **corner** of the feasible region.

## Setting up the model

And a linear program has three parts, and getting them right is most of the work.

And the **decision variables** are the quantities you choose, one for each thing you can change. And the **objective function** is the quantity you want to maximize or minimize, written in terms of the decision variables. And the **constraints** are the limits, each one written as a linear inequality.

### Worked calculation: setting up a problem

And a workshop makes chairs and tables. And a chair gives a profit of $20 and a table gives $40. And a chair takes 3 hours of labor and a table takes 6, and there are 60 labor hours available. And a chair uses 2 units of material and a table uses 5, and there are 25 units available.

And the decision variables are $c$ for the number of chairs and $t$ for the number of tables. And the objective is to maximize $P = 20c + 40t$. And the constraints are $3c + 6t \le 60$ for labor, $2c + 5t \le 25$ for material, and $c, t \ge 0$ for non-negativity.

## Finding the answer

And the **feasible region** is the set of all points satisfying every constraint, and it is a convex polygon, and the objective function is a straight line, and the best value of a straight line over a polygon is always reached at a **corner**.

### Worked calculation: the corner points

And the feasible region has corners where the constraint lines meet and at the intercepts.

And on the chair axis, $3c = 60$ gives $c = 20$, and the material constraint $2(20) = 40 > 25$ rules that out, and the binding intercept is $c = 12.5$, so one corner is $(12.5, 0)$.

And on the table axis, $5t = 25$ gives $t = 5$, and the labor constraint $6(5) = 30 \le 60$, so another corner is $(0, 5)$.

And the two constraint lines meet where $3c + 6t = 60$ and $2c + 5t = 25$. And multiplying the first by 5 gives $15c + 30t = 300$ and the second by 6 gives $12c + 30t = 150$, and subtracting gives $3c = 150$, so $c = 50$, and then $t = -15$, which is not allowed.

And so the two lines do not meet inside the first quadrant, and the feasible region is the triangle with corners $(0, 0)$, $(12.5, 0)$ and $(0, 5)$.

And the profit at each of those corners is $0$, $20(12.5) = 250$ and $40(5) = 200$. And so the maximum is 250 at $(12.5, 0)$, which is 12.5 chairs and no tables, and the labor constraint is the one that binds while the material constraint is slack.

### Worked calculation: the simplex method

And the **simplex method** is the algorithm that finds the corner without drawing anything, and it works by moving along the edges of the feasible region from one corner to a better one until no better one is available.

And it starts from the origin and, at each step, picks the variable that most improves the objective, moves as far along it as the constraints allow, and then re-optimizes. And it terminates because the objective strictly improves at every step and there are only finitely many corners.

And the practical version is a table of coefficients that gets rewritten at each step, and any spreadsheet or programming language can run it.

## The special cases

And there are three outcomes and it is worth knowing all three.

And if the objective line touches a corner, the optimum is **unique**. And if it lies along an edge, there are **infinitely many** optimal solutions, and every point on that edge is as good as every other. And if the objective can improve without limit, the problem is **unbounded** and the answer is that the objective should be pushed as far as you like.

And in a well-posed physical problem the third case is a sign that a constraint has been forgotten.

## The special case of the transportation problem

And one classic form deserves its own mention, because it is so common. And the **transportation problem** is about moving goods from several warehouses to several shops at minimum cost, and the constraints are that each warehouse ships exactly what it has and each shop receives exactly what it needs, and the solution is again at a corner.

## Where the sciences need this

And in engineering the allocation of production between products is a linear program, and so is the scheduling of a project with limited crews.

And in chemistry the blending of a feedstock to meet a specification at minimum cost is a linear program, and so is the choice of a diet that meets nutritional requirements at least cost.

And in medicine the allocation of beds or operating time between departments is a linear program, and the same tools decide how to allocate radiotherapy time to tumors of different sizes.

And in economics the allocation of a budget between competing uses is a linear program, and that is where the subject was born, during the Second World War, when the problem of getting the most out of a limited supply of strategic materials was solved exactly this way.

And the constraint that everything must be linear is what makes it solvable, and it is also its main limitation. And a program with a curved constraint, like a product of two quantities, is a nonlinear program, and those are much harder, and the methods that work here do not transfer.

## Your turn

**Maximize $P = 3x + 5y$ subject to $x + y \le 10$ and $2x + y \le 12$.** The corners are $(0, 0)$, $(6, 0)$, $(2, 8)$ and $(0, 10)$, and the profits are 0, 18, 38 and 50, so the maximum is 50 at $(0, 10)$.

**Why must the optimum be at a corner of the feasible region?** Because a straight line over a polygon reaches its extreme value at a vertex, and moving along an edge never improves it.

**What does it mean if the objective line lies along an edge of the feasible region?** There are infinitely many optimal solutions, and every point on that edge gives the same value.

**A linear program turns out to be unbounded. What has probably gone wrong?** A constraint is missing, and without it the objective can be pushed further without limit.

**What are the three parts of every linear program?** The decision variables, the objective function to optimize, and the constraints as linear inequalities.

## What to take away

A linear program has decision variables, an objective function and linear constraints, and the feasible region is a polygon. And the optimum is always at a corner, so the problem can be solved by evaluating the corners, or by the simplex algorithm when there are too many to draw. And the three outcomes, unique, infinitely many and unbounded, tell you what kind of answer the model is giving you.
