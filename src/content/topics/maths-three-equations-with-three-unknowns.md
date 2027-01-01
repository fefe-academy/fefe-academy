---
title: "Three Equations with Three Unknowns"
level: 3
subject: maths
unit: "D"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three unknowns, three equations, and one tidy method. Clear one unknown after the other until the system looks like a staircase, then climb back up."
---
In the candy store, three bags hang on the wall, and nobody has written a price on them. But you can see three baskets with a sign. A red one, a blue one and a green one: 9. Two red, one blue and a green: 12. One red, three blue and two green: 19. With two unknowns, you'd know what to do. With three, people usually start to run in circles. They take out the $x$ here, the $z$ there, and after ten lines they're back where they began. So you need a plan.

## The staircase

The plan's named after **Gauss**, although it was used in China two thousand years ago, with little sticks on a board. You want to get to a system that looks like this:

![Three lines of a system. The first has x, y and z, the second only y and z, and the third only z. A staircase line runs along the empty places.](/figures/staircase.svg)

In the last equation, there's only $z$. So you read it off, put it into the one above, then both into the first. You climb back up.

Three things are allowed, because they don't change the solution:
- swap two equations,
- multiply an equation by a number that isn't zero,
- **add a multiple of one equation to another.**

**Example 1.** The candy:

$$
\begin{aligned} x + y + z &= 9 \\ 2x + y + z &= 12 \\ x + 3y + 2z &= 19 \end{aligned}
$$

**First column.** Use the first equation to remove $x$ from the other two. Second minus 2 times the first: $-y - z = -6$. Third minus the first: $2y + z = 10$.

**Second column.** Now use the new second one to remove $y$ from the third. Third plus 2 times the second: $-z = -2$.

**Back up.** $z = 2$. Then $-y - 2 = -6$, so $y = 4$. Then $x = 9 - 4 - 2 = 3$.

Check in **all three**: $3 + 4 + 2 = 9$; $6 + 4 + 2 = 12$; $3 + 12 + 4 = 19$.

## Leave out the letters

You can save a lot of ink if you write only the numbers, with each letter in its column. A missing letter gets a 0.

**Example 2.** $x - 2y + 3z = 7$, $\;2x + y + z = 4$, $\;-3x + 2y - 2z = -10$.

| | $x$ | $y$ | $z$ | = |
| --- | --- | --- | --- | --- |
| I | 1 | −2 | 3 | 7 |
| II | 2 | 1 | 1 | 4 |
| III | −3 | 2 | −2 | −10 |
| II − 2·I | 0 | 5 | −5 | −10 |
| III + 3·I | 0 | −4 | 7 | 11 |
| 5·III + 4·II | 0 | 0 | 15 | 15 |

So $z = 1$. From $5y - 5 = -10$: $y = -1$. From $x + 2 + 3 = 7$: $x = 2$.

Always write what you did on the left, such as "II − 2·I". When you look for a mistake later, you'll thank yourself.

**Example 3.** If the first equation doesn't start with 1, look for one that does, and swap. Fractions in the first step make everything ugly.

## Three planes

Each equation with three unknowns is a **plane** in space. Three planes usually meet in one single point, like the two walls and the floor in the corner of a room. But not always.

![Three drawings of planes. In the first, three planes meet in one point. In the second, they share a whole line. In the third, they form an open tent without any common point.](/figures/threeplanes.svg)

**Example 4.** You get to the last line, and it says $0 = 5$. Then there's **no solution**. The planes have no common point.

**Example 5.** The last line says $0 = 0$. Then one equation was only a mixture of the other two, and there are **infinitely many** solutions. With $x + y + z = 6$ and $y - z = 1$, choose any $z$: then $y = z + 1$ and $x = 5 - 2z$. Every $z$ gives one solution.

| Last line | Solutions |
| --- | --- |
| $15z = 15$ | exactly one |
| $0 = 5$ | none |
| $0 = 0$ | infinitely many |

## Stories with three unknowns

**Example 6.** A parabola $y = ax^2 + bx + c$ goes through $(1, 2)$, $(2, 3)$ and $(3, 8)$. Each point gives an equation: $a + b + c = 2$, $4a + 2b + c = 3$, $9a + 3b + c = 8$. Subtract neighbors: $3a + b = 1$ and $5a + b = 5$. So $a = 2$, $b = -5$, $c = 5$: $y = 2x^2 - 5x + 5$.

**Example 7.** In a class of 27, there are as many cyclists as walkers and bus riders together, minus one. There are four more bus riders than walkers. $c + w + b = 27$, $c = w + b - 1$, $b = w + 4$. Put $w + b = c + 1$ into the first: $2c + 1 = 27$, $c = 13$. Then $w + b = 14$, $w = 5$, $b = 9$. The general method always works, but if an equation already says "$b = \dots$", just put it in.

It looks like a lot of work, but it's always the same work. That's why computers love this method. A weather model solves systems with millions of unknowns in this way, or in a clever version of it, several times an hour.

## Your turn

**What should the last equation look like after the elimination?** It should have only one unknown, so that you can read it off.

**What do you do if the last line says $0 = -3$?** Stop. The system has no solution.

**What does $0 = 0$ in the last line mean?** One equation didn't say anything new, so there are infinitely many solutions.

**Which three steps are allowed?** Swapping equations, multiplying one by a number that isn't zero, and adding a multiple of one to another.

**What's each equation in space?** A plane. The solution's the point where all three meet.

## What to take away

Clear the x from two equations, then the y from one. Read off z, climb back up, and check in all three.
