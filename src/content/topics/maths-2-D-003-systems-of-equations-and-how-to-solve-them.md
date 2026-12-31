---
title: "Systems of Equations and How to Solve Them"
level: 2
subject: maths
unit: "C"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two questions, two unknowns, and one answer that satisfies both at once. This lesson is about finding it, and about knowing when there is no answer at all."
---

What is a system of equations, and what makes its solution different?
Some problems have two unknowns and two conditions that must hold at the
same time. Written down, the conditions make a **system of equations**.
Its solution is a pair of numbers that makes every equation true at
once, so you cannot find it from one equation alone.

This lesson is about three methods for finding that solution, two with
algebra and one with a graph, and about the three possible outcomes.

## What does a system look like?

A **system** is two or more equations in the same variables. Here is an
example:

$$
x + y = 10 \quad \text{and} \quad 2x + y = 16
$$

A **solution** of the system is a pair of values that makes every equation true at once. You can check a candidate by substituting it into both equations.

## What is the elimination method?

The first method is **elimination**, and it works by making the $x$ terms (or the $y$ terms) cancel, so that you are left with one equation in one unknown.

### How do you solve a system by elimination?

The system is $x + y = 10$ and $2x + y = 16$. You subtract the first equation from the second, and because the $y$ terms are identical they cancel, leaving $x = 6$.

$$
(2x + y) - (x + y) = 16 - 10 \quad \Rightarrow \quad x = 6
$$

Then you substitute back into the first equation: $6 + y = 10$, so $y = 4$. The check: $6 + 4 = 10$ and $12 + 4 = 16$, so both hold.

### How do you eliminate when nothing cancels?

The system is $3x + 2y = 16$ and $x - y = 2$. Nothing cancels yet, so
you multiply the second equation by 3 to get $3x - 3y = 6$. Now both
equations contain $3x$, and subtracting the first from this one removes
it.

$$
(3x - 3y) - (3x + 2y) = 6 - 16 \quad \Rightarrow \quad -5y = -10 \quad \Rightarrow \quad y = 2
$$

Then $x - 2 = 2$, so $x = 4$. The check: 3 times 4 plus 2 times 2 is 12 plus 4, which is 16, and 4 minus 2 is 2.

## What is the substitution method?

The second method is **substitution**, and it is usually shorter when one equation is already solved for one variable. You solve that equation for the variable, put the result into the other equation, solve, and substitute back.

### How do you solve a system by substitution?

The system is $y = 3x + 2$ and $y = 5x - 6$. You put $3x + 2$ in place of $y$ in the second equation.

$$
3x + 2 = 5x - 6 \quad \Rightarrow \quad 8 = 2x \quad \Rightarrow \quad x = 4
$$

Then $y = 3 \times 4 + 2 = 14$. The check: $5 \times 4 - 6 = 14$.

## How can a graph solve a system?

The third method is to draw the **graph** of both equations and look for
where they cross. Each equation is a straight line, and the crossing
point is the pair that satisfies both.

Reading a point off a graph is less precise than algebra, but the graph
shows you at a glance how many solutions to expect.

## What are the three possible outcomes?

A system of two linear equations in two unknowns always has one of
**three** outcomes.

The first is a **unique solution**, where the lines cross at exactly one
point. The second is **no solution**, where the lines are parallel and
never meet. The third is **infinitely many solutions**, where the two
equations describe the same line written in different ways.

Elimination shows you which one you have. If everything cancels and you
are left with $0 = 0$, there are infinitely many solutions. If you are
left with something false, such as $0 = 5$, there are none.

### How do you recognize each case?

The system is $2x + 3y = 12$ and $4x + 6y = 30$. You double the first equation to get $4x + 6y = 24$ and subtract that from the second, which leaves $0 = 6$, and that is false. The lines are parallel and there is no solution.

$$
(4x + 6y) - (4x + 6y) = 30 - 24 \quad \Rightarrow \quad 0 = 6 \quad \text{(false)}
$$

The system $2x + 3y = 12$ and $4x + 6y = 24$ is the third case. Doubling
the first equation gives the second, and eliminating leaves $0 = 0$,
which is always true, so every point on the line is a solution.

## How are systems used in the world?

Many real problems come down to two conditions on two unknowns, and the
algebra is the same every time.

### How do you solve a problem with two unknowns?

A store sells coffee at 9 dollars a bag and tea at 6 dollars a bag. One
morning it sold 30 bags for 210 dollars. How many of each did it sell?

Let $c$ be the number of coffee bags and $t$ the number of tea bags. The two conditions give two equations: $c + t = 30$ and $9c + 6t = 210$. You eliminate $t$ by multiplying the first equation by 6 to get $6c + 6t = 180$, and subtracting that from the second gives $3c = 30$, so $c = 10$.

$$
6c + 6t = 180, \qquad 9c + 6t = 210 \quad \Rightarrow \quad 3c = 30 \quad \Rightarrow \quad c = 10
$$

Then $t = 30 - 10 = 20$. The check: 10 coffee bags at 9 dollars is 90, 20 tea bags at 6 dollars is 120, and 90 plus 120 is 210.

## What is the geometry behind the algebra?

The three cases are easy to picture. In two variables, each linear
equation is a line in the plane, and two lines either cross at one
point, or are parallel and never meet, or are the same line.

In three variables, each equation is a **plane**. Three planes can meet
at a single point, meet along a line, or have no point that lies on all
three. If all three equations describe the same plane, every point of
that plane is a solution.

## Your turn

**What is the solution of $x + y = 6$ and $x - y = 2$?** Adding the
equations gives $2x = 8$, so $x = 4$, and then $y = 2$.

**What does it mean if elimination leaves you with $0 = 0$?** It means
that the two equations describe the same line, so there are infinitely
many solutions.

**What is the solution of $2x + y = 7$ and $x - y = 2$?** Adding the
equations gives $3x = 9$, so $x = 3$, and then $y = 1$.

**A store sells pens at 2 dollars and notebooks at 5 dollars, and it
sells 30 items for 90 dollars. How many of each does it sell?** With $p$
pens and $n$ notebooks, $p + n = 30$ and $2p + 5n = 90$. That gives
$n = 10$ and $p = 20$.

**How does a graph show you how many solutions a system has?** Two lines
that cross have one solution, two parallel lines have none, and two
equations for the same line have infinitely many.

## What to take away

A system is a set of equations that must hold at the same time, and a
solution satisfies all of them. Elimination and substitution find it
with algebra, and a graph shows it as the point where two lines cross.
There can be one solution, none, or infinitely many, and elimination
tells you which of the three you have.
