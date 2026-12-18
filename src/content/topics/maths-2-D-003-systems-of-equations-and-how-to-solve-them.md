---
title: "Systems of Equations and How to Solve Them"
level: 2
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two questions, two unknowns, and one answer that satisfies both at once. This lesson is about finding it, and about knowing when there is no answer at all."
---

Some problems have two unknowns and two conditions, and the conditions have to hold at the same time. And a **system of equations** is that situation written down. And the point of a system is that the solution is a single pair that satisfies every equation simultaneously, and finding it is a different kind of problem from solving one equation.

And this lesson is about the two methods that work, and about the three possible outcomes.

## What a system looks like

And a **system** is two or more equations in the same variables. And the standard example is:

$$
x + y = 10 \quad \text{and} \quad 2x + y = 16
$$

And a **solution** of the system is a pair of values that makes every equation true at once. And you can check a candidate by substituting it into both equations.

## The elimination method

And the first method is **elimination**, and it works by making the $x$ terms (or the $y$ terms) cancel, so that you are left with one equation in one unknown.

### Worked calculation: eliminating

And the system is $x + y = 10$ and $2x + y = 16$. And you subtract the first equation from the second, and because the $y$ terms are identical they cancel, leaving $x = 6$.

$$
(2x + y) - (x + y) = 16 - 10 \quad \Rightarrow \quad x = 6
$$

And then you substitute back into the first equation: $6 + y = 10$, so $y = 4$. And the check: $6 + 4 = 10$ and $12 + 4 = 16$, so both hold.

### Worked calculation: eliminating with multiplication

And the system is $3x + 2y = 16$ and $x - y = 2$. And here the $x$ terms are 3 and 1, so you multiply the second equation by 3 to get $3x - 3y = 6$, and then subtract the first equation from it, and now the $x$ terms do cancel, because 3 minus 3 is zero.

$$
(3x - 3y) - (3x + 2y) = 6 - 16 \quad \Rightarrow \quad -5y = -10 \quad \Rightarrow \quad y = 2
$$

And then $x - 2 = 2$, so $x = 4$. And the check: 3 times 4 plus 2 times 2 is 12 plus 4, which is 16, and 4 minus 2 is 2.

## The substitution method

And the second method is **substitution**, and it is usually shorter when one equation is already solved for one variable. And you solve that equation for the variable, put the result into the other equation, solve, and substitute back.

### Worked calculation: substitution

And the system is $y = 3x + 2$ and $y = 5x - 6$. And you put $3x + 2$ in place of $y$ in the second equation.

$$
3x + 2 = 5x - 6 \quad \Rightarrow \quad 8 = 2x \quad \Rightarrow \quad x = 4
$$

And then $y = 3 \times 4 + 2 = 14$. And the check: $5 \times 4 - 6 = 14$.

## The graph method

And the third method is to **graph** both equations and look for where they cross. And each equation is a straight line, and the crossing point is the pair that satisfies both.

And graphing is slow but diagnostic, because the graph tells you which of the three cases you are in before any algebra.

## Three cases, not two

And this is the part that surprises people. And a system of two linear equations in two unknowns has one of **three** outcomes, not two.

And the first is a **unique solution**, where the lines cross at exactly one point. And the second is **no solution**, where the lines are parallel and distinct. And the third is **infinitely many solutions**, where the two equations are actually the same line written differently.

And the elimination step alone tells you which case you are in: $0 = 0$ means infinitely many, and $0 = 5$ means none.

### Worked calculation: identifying the case

And the system is $2x + 3y = 12$ and $4x + 6y = 30$. And you double the first equation to get $4x + 6y = 24$, and subtract that from the second, and you get $0 = 6$, which is false. And so the lines are parallel and there is no solution.

$$
(4x + 6y) - (4x + 6y) = 30 - 24 \quad \Rightarrow \quad 0 = 6 \quad \text{(false)}
$$

And the system $2x + 3y = 12$ and $4x + 6y = 24$ is the second case, because doubling the first gives the second, and eliminating leaves $0 = 0$, which is true, so every point on the line is a solution.

## Systems in the world

And two conditions on two unknowns are the norm in real problems, and the algebra is the same every time.

### Worked calculation: a problem with two unknowns

And a shop sells coffee at 9 dollars a bag and tea at 6 dollars a bag, and on one morning the shop sold 30 bags for 210 dollars. And how many of each were there?

And let $c$ be the number of coffee bags and $t$ the number of tea bags. And the two conditions give two equations: $c + t = 30$ and $9c + 6t = 210$. And you eliminate $t$ by multiplying the first equation by 6 to get $6c + 6t = 180$, and subtracting that from the second gives $3c = 30$, so $c = 10$.

$$
6c + 6t = 180, \qquad 9c + 6t = 210 \quad \Rightarrow \quad 3c = 30 \quad \Rightarrow \quad c = 10
$$

And then $t = 30 - 10 = 20$. And the check: 10 coffee bags at 9 dollars is 90, and 20 tea bags at 6 dollars is 120, and 90 plus 120 is 210.

## The geometry behind the algebra

And it is worth seeing what the three cases look like, because the algebra is really just geometry in disguise. And in two variables, each linear equation is a line in the plane. And two lines either cross at one point, or are parallel and never meet, or are the same line. And that is the whole of the three cases.

And in three variables, each equation is a **plane**, and three planes either meet at one point, or meet in a line, or fail to have any common point at all.

## Your turn

**Solve $x + y = 6$ and $x - y = 2$.** Adding gives $2x = 8$, so $x = 4$, and then $y = 2$.

**What does it mean if eliminating from a system gives you $0 = 0$?** The two equations describe the same line, so there are infinitely many solutions.

**Solve $2x + y = 7$ and $x - y = 2$.** Adding gives $3x = 9$, so $x = 3$, and then $y = 1$.

**A shop sells pens at 2 dollars and notebooks at 5 dollars, and sells 30 items for 90 dollars. How many of each?** With $p$ pens and $n$ notebooks, $p + n = 30$ and $2p + 5n = 90$, which gives $n = 10$ and $p = 20$.

**Why can graphing tell you the case before you start algebra?** Parallel lines never meet, coincident lines meet everywhere, and crossing lines meet at one point.

## What to take away

A system is a set of equations that must hold at the same time, and a solution satisfies all of them. Elimination and substitution are the two algebraic methods, and graphing shows which of the three possible outcomes you have. And the three outcomes are a unique solution, no solution, or infinitely many, and the elimination step tells you which one you have.
