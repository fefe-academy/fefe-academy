---
title: "Simultaneous Equations and the Graph of the Solution"
level: 3
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two equations at once, two unknowns, and one point where the lines cross. The graph shows you what the algebra is doing."
---
How do you solve two equations at the same time? **Simultaneous
equations**, also called a system of equations, are equations in the
same unknowns that must all be true at once. On a graph, each linear
equation in two unknowns is a straight line, so the solution is the
point where the two lines cross. If the lines are parallel there is no
solution, and if they are the same line there are infinitely many.

It helps to keep that picture in mind, because it explains what the
algebraic methods are doing and why there are only three possible
outcomes.

## What are two equations in two unknowns?

Here is a pair of linear equations:

$$
x + y = 5, \qquad 2x - y = 1
$$

The **solution** is the ordered pair $(x, y)$ that satisfies both at once.

## What are the two algebraic methods?

There are two methods, and both are worth knowing.

The **elimination method** adds or subtracts whole equations so that one
of the variables disappears. The **substitution method** solves one
equation for one of the variables and then puts the result into the
other equation.

### How do you solve equations by elimination?

The equations are $x + y = 5$ and $2x - y = 1$. When you add them, $+y$
and $-y$ cancel, and you get $3x = 6$, so $x = 2$. Then the first
equation gives $2 + y = 5$, so $y = 3$.

To check, you put $(2, 3)$ into both equations. $2 + 3 = 5$ and
$2(2) - 3 = 1$, so both hold.

### How do you solve equations by substitution?

You can solve the same equations the other way. From $x + y = 5$ you get
$y = 5 - x$, and you substitute that into the second equation:

$$
2x - (5 - x) = 1 \quad \Rightarrow \quad 3x - 5 = 1 \quad \Rightarrow \quad 3x = 6 \quad \Rightarrow \quad x = 2
$$

Then $y = 5 - 2 = 3$.

## What does the graph tell you?

The equation $x + y = 5$ describes the set of all points whose coordinates add to 5, and that set is a straight line. The equation $2x - y = 1$ describes the set of all points where $2x - y$ equals 1, and that is another straight line.

The solution is where the two lines meet. If they cross, there is one
solution. If they are parallel and separate, there is none. If they are
the same line, there are infinitely many.

### How can you see the number of solutions?

The lines $x + y = 5$ and $x + y = 8$ are parallel, because both have a
slope of $-1$ and their intercepts are different. They never meet, so
the system has **no solution**. The equations $x + y = 5$ and
$2x + 2y = 10$ describe the same line twice, so every point on it is a
solution and the system has **infinitely many solutions**. The pair
$x + y = 5$ and $2x - y = 1$ has **one solution**, at $(2, 3)$.

When both equations are already solved for $y$, you can set the two
expressions equal. For the lines $y = 2x + 1$ and $y = -x + 4$ that
gives $2x + 1 = -x + 4$, so $x = 1$ and $y = 3$. This is substitution in
its shortest form.

## What does each equation look like on the graph?

It is worth being precise about each line, because the graph shows at a
glance things that are hard to see in the algebra.

The equation $x + y = 5$ can be rearranged as $y = -x + 5$. That is the
**slope-intercept form**, and it says that the line has a slope of $-1$
and crosses the vertical axis at 5. The equation $2x - y = 1$ becomes
$y = 2x - 1$, with a slope of 2 and an intercept of $-1$.

The slopes are different, so the lines are not parallel and must cross
exactly once. A quick sketch shows you roughly where, and the algebra
gives you the exact point.

The graph also catches mistakes. If your answer were $(3, 2)$, the
sketch would show that this point lies on the first line and not on the
second.

## How do three equations in three unknowns work?

The same ideas extend to three equations in three unknowns, and each
equation is now a plane in space. Three planes can meet at a single
point, meet along a line, or have no point that lies on all three. All
three equations can also describe the same plane, and then every point
of it is a solution.

### How do you solve a system of three equations?

The equations are $x + y + z = 6$, $2x - y + z = 3$ and
$x + 2y - z = 2$. First you get rid of $z$. Adding the first and the
third gives $2x + 3y = 8$, and adding the second and the third gives
$3x + y = 5$. That leaves two equations in two unknowns. The second of
them gives $y = 5 - 3x$, and putting that into the first gives
$2x + 15 - 9x = 8$, so $7x = 7$ and $x = 1$. Then $y = 5 - 3 = 2$, and
the first equation gives $z = 6 - 1 - 2 = 3$.

To check, you put $(1, 2, 3)$ into all three equations: $1 + 2 + 3 = 6$,
$2 - 2 + 3 = 3$ and $1 + 4 - 3 = 2$. All three hold.

## How does elimination work with larger coefficients?

When nothing cancels at first, elimination still works, and you scale
the equations before you add them. If an equation contains fractions,
you can clear them by multiplying the whole equation by a common
multiple of the denominators.

### How do you solve a system with awkward numbers?

The equations are $3x + 2y = 16$ and $5x - 3y = 5$. To get rid of $y$,
you multiply the first equation by 3 and the second by 2, which gives
$9x + 6y = 48$ and $10x - 6y = 10$. When you add them, $y$ cancels:

$$
19x = 58 \quad \Rightarrow \quad x = \frac{58}{19} = 3.05
$$

Then $3 \times \frac{58}{19} + 2y = 16$, which is $9.16 + 2y = 16$, so
$2y = 6.84$ and $y = 3.42$. To two decimal places the solution is
$(3.05, 3.42)$.

## How are systems of equations used in the sciences?

A circuit with two loops, a chemical equation that has to be balanced,
and a mixture of two syrups all lead to systems of equations.

Suppose a cook has a 20% sugar syrup and a 50% sugar syrup, and wants 30
kilograms of a 35% syrup. Let $x$ be the number of kilograms of the weak
syrup and $y$ the number of kilograms of the strong one. The total mass
gives the equation $x + y = 30$, and the sugar gives
$0.2x + 0.5y = 0.35 \times 30 = 10.5$.

Multiplying the first equation by 0.2 gives $0.2x + 0.2y = 6$.
Subtracting that from the sugar equation gives $0.3y = 4.5$, so $y = 15$
and $x = 15$. The cook needs 15 kilograms of each, which makes sense,
because 35% is exactly halfway between 20% and 50%.

## Your turn

**What is the solution of $x + 2y = 7$ and $x - y = 1$?** Subtracting
the second equation from the first gives $3y = 6$, so $y = 2$ and
$x = 3$.

**How many solutions does the system $y = 2x + 1$ and $y = 2x + 5$ have?** None, because the two lines are parallel and never meet.

**What makes a system have infinitely many solutions?** The two equations describe the same line, so every point on that line satisfies both.

**Why should you check a solution in every equation of the system?**
Because a wrong answer can still satisfy one of the equations by
accident, and only a correct answer satisfies them all.

**What is the solution of $2x + y = 11$ and $x - y = 1$?** Adding the
equations gives $3x = 12$, so $x = 4$, and then $y = 3$.

## What to take away

Two linear equations in two unknowns have exactly one solution when
their lines cross, none when the lines are parallel and separate, and
infinitely many when they are the same line. Elimination removes a
variable by adding or subtracting whole equations, and substitution
replaces a variable with an expression for it. Both methods work for
larger systems too, one variable at a time.
