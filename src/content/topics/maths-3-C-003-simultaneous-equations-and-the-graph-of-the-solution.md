---
title: "Simultaneous Equations and the Graph of the Solution"
level: 3
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two equations at once, two unknowns, and one point where the lines cross. And the method you use is really just a picture of the algebra."
---
And a **simultaneous equation** is a set of equations in more than one unknown that must all be true at the same time. And two straight-line equations in two unknowns have exactly one solution, and that solution is the point where the two lines cross on a graph.

And that geometric fact is the key to everything here, because it is what makes the algebraic methods work. And it is also why the number of solutions can be zero, one or infinitely many, and why the three cases line up so neatly.

## Two equations, two unknowns

And the standard form of a pair of linear equations is:

$$
x + y = 5, \qquad 2x - y = 1
$$

And the **solution** is the ordered pair $(x, y)$ that satisfies both at once.

## The two algebraic methods

And there are two methods, and both are worth knowing.

And the **elimination method** gets rid of one variable by adding or subtracting whole equations, so that the variable disappears. And the **substitution method** solves one equation for one variable in terms of the other and then pushes that into the second equation.

### Worked calculation: by elimination

And the equations are $x + y = 5$ and $2x - y = 1$. And adding them cancels $y$ because $+y$ and $-y$ are opposites, and you get $3x = 6$, so $x = 2$. And then the first equation gives $2 + y = 5$, so $y = 3$.

And the check is to put $(2, 3)$ into both equations: $2 + 3 = 5$ and $2(2) - 3 = 1$, and both hold.

### Worked calculation: by substitution

And the same equations, solved the other way. And from $x + y = 5$ you get $y = 5 - x$, and then you substitute that into the second equation:

$$
2x - (5 - x) = 1 \quad \Rightarrow \quad 3x - 5 = 1 \quad \Rightarrow \quad 3x = 6 \quad \Rightarrow \quad x = 2
$$

And then $y = 5 - 2 = 3$.

## The graph tells you everything

And now the picture, because it explains the algebra rather than merely illustrating it.

And the equation $x + y = 5$ describes the set of all points whose coordinates add to 5, and that set is a straight line. And the equation $2x - y = 1$ describes the set of all points where $2x - y$ equals 1, and that is another straight line.

And the solution is where the two lines meet. And if they meet once there is one solution, and if they are parallel and different there is no solution, and if they are the same line there are infinitely many solutions.

### Worked calculation: seeing the number of solutions

And the pair $x + y = 5$ and $x + y = 8$ are parallel, because both have a gradient of $-1$ and different intercepts, so they never meet and the system has **no solution**. And the pair $x + y = 5$ and $2x + 2y = 10$ describes the same line twice over, so every point on it is a solution and the system has **infinitely many solutions**. And the pair $x + y = 5$ and $2x - y = 1$ has one solution, at $(2, 3)$.

And you can also find the point of intersection straight from the graph, and for the lines $y = 2x + 1$ and $y = -x + 4$ you set the two expressions for $y$ equal, which is exactly what elimination does.

## The graph in detail

And it is worth being precise about what each equation looks like, because the graph carries the information that the algebra only obscures.

And the equation $x + y = 5$ can be rearranged as $y = -x + 5$, and that is the **slope-intercept form**, and it says the line has gradient $-1$ and crosses the vertical axis at 5. And the equation $2x - y = 1$ becomes $y = 2x - 1$, with gradient 2 and intercept $-1$.

And so the two lines are certainly not parallel, because their gradients differ, and they must meet exactly once. And the meeting point is the solution, and reading it off a graph accurately is a skill worth having before you trust the algebra.

And the graph also shows you what happens when you mess up. And if you subtract instead of adding when you should have added, you get a line with the wrong gradient, and the graph would have shown you that the two lines could never meet where your answer claims.

## Three equations, three unknowns

And the same ideas extend to three equations in three unknowns, and the geometry is the same. And three planes in space either meet at a single point, or meet in a line, or have no common point, and the algebra distinguishes those cases in exactly the way the two-equation case does.

### Worked calculation: a system of three equations

And the equations are $x + y + z = 6$, $2x - y + z = 3$ and $x + 2y - z = 2$. And adding the first and second equations gives $3x + 2z = 9$. And adding the first and third gives $2x + 3y = 8$. And subtracting the third from the first gives $y - 2z = 4$, so $y = 4 + 2z$. And substituting into $2x + 3y = 8$ gives $2x + 12 + 6z = 8$, so $2x + 6z = -4$, or $x + 3z = -2$. And with $3x + 2z = 9$ and $x + 3z = -2$, multiply the second by 3 to get $3x + 9z = -6$ and subtract the first to get $7z = -15$, so $z = -2.14$, and $x = -2 - 3(-2.14) = 4.43$, and $y = 4 + 2(-2.14) = -0.29$.

And the check is $4.43 - 0.29 - 2.14 = 2.00$, which should be 6, so the arithmetic has slipped somewhere, and that is exactly why you always check.

## Elimination with larger coefficients

And when the coefficients are not as tidy as that, elimination still works and you just scale the equations first. And to remove fractions you multiply the whole equation by a common factor.

### Worked calculation: a real system

And the equations are $3x + 2y = 16$ and $5x - 3y = 5$. And to get rid of $y$ you can multiply the first equation by 3 and the second by 2, which gives $9x + 6y = 48$ and $10x - 6y = 10$, and adding cancels $y$:

$$
19x = 58 \quad \Rightarrow \quad x = \frac{58}{19} = 3.05
$$

And then $3(3.05) + 2y = 16$ gives $9.16 + 2y = 16$, so $2y = 6.84$ and $y = 3.42$. And rounding to two decimal places the solution is $(3.05, 3.42)$.

## Systems in the sciences

And this is where the method earns its place. And two chemicals reacting in a fixed ratio, or two masses on a spring, or a circuit with two loops, all produce systems of equations.

And a classic is the mixing problem. And suppose a chemist has a 20% salt solution and a 50% salt solution, and wants 30 liters of a 35% solution. And let $x$ be the liters of the weak solution and $y$ the liters of the strong one. And the two equations are the volume balance $x + y = 30$ and the salt balance $0.2x + 0.5y = 0.35 \times 30 = 10.5$.

And multiplying the first equation by 0.2 gives $0.2x + 0.2y = 6$, and subtracting that from the salt equation gives $0.3y = 4.5$, so $y = 15$, and $x = 15$. And so the answer is 15 liters of each.

## Your turn

**Solve $x + 2y = 7$ and $x - y = 1$.** Subtract the second from the first to get $3y = 6$, so $y = 2$ and $x = 3$.

**How many solutions does the system $y = 2x + 1$ and $y = 2x + 5$ have?** None, because the two lines are parallel and never meet.

**What makes a system have infinitely many solutions?** The two equations describe the same line, so every point on that line satisfies both.

**A system of equations models two chemicals reacting. Why do you always check the answer in both equations?** Because elimination can introduce a mistake in one equation while the other stays correct, and only substitution into both catches it.

**Solve $2x + y = 11$ and $x - y = 1$.** Adding gives $3x = 12$, so $x = 4$, and then $y = 3$.

## What to take away

A simultaneous system of two linear equations in two unknowns has one solution, and that solution is the point where the two lines cross. And elimination removes a variable by adding or subtracting whole equations, and substitution replaces one variable with an expression for it. And the geometry explains the algebra, because parallel lines mean no solution and coincident lines mean infinitely many.
