---
title: "Linear Programming: Modeling and Solving with the Tools"
level: 5
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "You want the best result you can get within a set of limits, and every relationship is a straight line. If there is a best answer, you can find it at a corner."
---
What does linear programming do? **Linear programming** finds the
largest or the smallest value of a quantity, such as a profit or a cost,
when you have to stay within a set of limits. Everything in the problem
has to be **linear**, which means that each variable is only multiplied
by a number and added to the others.

The standard example is a factory that makes two products with limited
labor and limited material. The surprising and very useful fact is that
if there is a best answer, you can find it at a **corner** of the region
that the limits allow.

## How do you set up the model?

A linear program has three parts, and getting them right is most of the work.

The **decision variables** are the quantities you choose, one for each
thing you can change. The **objective function** is the quantity you
want to maximize or minimize, written in terms of those variables. The
**constraints** are the limits, each one written as a linear inequality
or equation.

### How do you set up a problem?

A workshop makes chairs and tables. A chair brings a profit of 20
dollars and a table brings 40 dollars. A chair takes 3 hours of work and
a table takes 6, and 60 hours are available. A chair needs 2 boards and
a table needs 5, and there are 25 boards.

The decision variables are $c$, the number of chairs, and $t$, the
number of tables. You want to maximize $P = 20c + 40t$. The constraints
are $3c + 6t \le 60$ for the hours, $2c + 5t \le 25$ for the boards, and
$c \ge 0$ and $t \ge 0$, because you cannot make a negative number of
anything.

## How do you find the answer?

The **feasible region** is the set of all the points that satisfy every
constraint, and here it is a polygon. All the points with the same
profit lie on a straight line. If you slide that line toward higher
profits, the last part of the region that it touches is a **corner**, or
a whole edge with a corner at each end.

### How do you find the corner points?

You look at where the region meets the axes and at where the constraint
lines cross.

If you make only chairs, the boards run out first. $2c = 25$ gives
$c = 12.5$, while the hours would allow 20, so one corner is
$(12.5, 0)$.

If you make only tables, the boards run out first again. $5t = 25$ gives
$t = 5$, while the hours would allow 10, so another corner is $(0, 5)$.

The two lines cross where $3c + 6t = 60$ and $2c + 5t = 25$. Multiplying
the first equation by 5 and the second by 6 gives $15c + 30t = 300$ and
$12c + 30t = 150$. Subtracting gives $3c = 150$, so $c = 50$ and
$t = -15$, and you cannot make a negative number of tables.

That means that the lines do not cross anywhere in the region. It is the
triangle with corners $(0, 0)$, $(12.5, 0)$ and $(0, 5)$.

The profit at those corners is 0, $20 \times 12.5 = 250$ and
$40 \times 5 = 200$ dollars, so the largest value is 250 dollars at
$(12.5, 0)$. The boards are what limits you there. All 25 of them are
used, and only $3 \times 12.5 = 37.5$ of the 60 hours are.

You cannot sell half a chair, though. If only whole numbers make sense,
the best profit is 240 dollars, from 12 chairs or from 10 chairs and 1
table. Problems with that extra condition belong to **integer
programming**, and large ones are much harder to solve.

### How does the simplex method work?

The **simplex method** finds the best corner without any drawing. It
moves along the edges of the feasible region from one corner to a better
one, until no neighboring corner is better.

It often starts from the origin. At each step it picks a variable that
improves the objective and increases it as far as the constraints allow,
and that brings it to another corner. There are only finitely many
corners, so the method comes to an end, as long as it does not go around
in a circle through steps that leave the objective unchanged. A simple
rule for picking the variable prevents that.

In practice the method works on a table of numbers that is rewritten at
every step. Spreadsheets have a solver that does it for you, and so do
most programming languages, so your job is to set up the model
correctly.

## What are the special cases?

A linear program does not always have exactly one best answer. There are
four possible outcomes.

The best answer can be **unique**, at a single corner. If two
neighboring corners are equally good, every point on the edge between
them is as good as they are, and there are **infinitely many** best
answers. If the objective can improve without limit, the problem is
**unbounded**. If the constraints contradict each other, no point
satisfies them all, and the problem is **infeasible**.

In a real problem, an unbounded result is usually a sign that you have
forgotten a constraint. An infeasible one means that you have asked for
more than the limits allow.

## What is the transportation problem?

One kind of linear program is so common that it has a name of its own.
The **transportation problem** asks for the cheapest way to move goods
from several warehouses to several stores. No warehouse can ship more
than it has, and every store has to receive what it needs. The cheapest
plan is again at a corner.

## Where do the sciences need this?

In engineering, companies use linear programs to divide production
between several products and to plan the work of a limited number of
crews.

In chemistry, refineries use them to blend a gasoline that meets every
specification at the lowest cost. In nutrition, finding the cheapest
diet that covers everything the body needs was one of the first large
problems ever solved in this way.

In medicine, hospitals can plan their beds and operating rooms with
them. In radiotherapy they help to choose the beams, so that a tumor
gets the dose it needs and the dose to the healthy tissue around it
stays below a limit.

In economics, the method grew out of planning problems. Leonid
Kantorovich described how to plan production with it in the Soviet Union
in 1939, and George Dantzig developed the simplex method in the United
States in 1947.

Everything has to be linear, and that is the main limitation of the
method. If the objective or a constraint contains a product of two
variables, the problem is a **nonlinear program**. Its best answer need
not be at a corner, and it is usually much harder to find.

## Your turn

**What is the maximum of $P = 3x + 5y$ when $x + y \le 10$,
$2x + y \le 12$, $x \ge 0$ and $y \ge 0$?** The corners are $(0, 0)$,
$(6, 0)$, $(2, 8)$ and $(0, 10)$, where $P$ is 0, 18, 46 and 50, so the
maximum is 50 at $(0, 10)$.

**If a linear program has a best value, why can you always find it at a
corner?** Along any edge the objective either stays the same or changes
steadily in one direction, so the best point on the edge is at one of
its ends, and the ends are corners.

**What does it mean if two neighboring corners both give the best
value?** Every point on the edge between them gives the same value, so
there are infinitely many best answers.

**A linear program turns out to be unbounded. What has probably gone
wrong?** A constraint is probably missing, because in real life
something always stops a profit from growing forever.

**What are the three parts of every linear program?** They are the
decision variables, the objective function that you want to maximize or
minimize, and the constraints, which are linear.

## What to take away

A linear program has decision variables, an objective function and
linear constraints. The points that satisfy all of the constraints form
the feasible region, and if there is a best value you can find it at a
corner. With two variables you can check the corners by hand, and for
larger problems the simplex method does it for you. A linear program can
have one best answer or infinitely many. It has none if it is unbounded
or if its constraints contradict each other.
