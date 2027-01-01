---
title: "Linear Equations with Two Unknowns and Their Lines"
level: 2
subject: maths
unit: "G"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One equation with x and y has endless solutions, and they all lie on a straight line. Learn to find them, draw them and read them."
---
At the bakery, a roll costs \$1 and a pretzel costs \$2. You spend exactly \$10. What did you buy? You can't know. It could've been 10 rolls, or 5 pretzels, or 4 rolls and 3 pretzels. One sentence isn't enough to pin down two unknown things. But it isn't nothing, either. It rules out nearly everything, and what's left has a beautiful shape.

## Pairs as solutions

If $x$ is the number of rolls and $y$ the number of pretzels, then

$$
x + 2y = 10
$$

This is a **linear equation with two unknowns**. A solution isn't a number any more. It's a **pair** of numbers $(x, y)$ that makes it true. $(4, 3)$ is one, because $4 + 6 = 10$. $(3, 4)$ isn't, because $3 + 8 = 11$. The order matters: $x$ always comes first.

To find solutions, choose one of them and work out the other. It's easiest to solve for $y$ first:

$$
y = \frac{10 - x}{2}
$$

| $x$ | 0 | 2 | 4 | 6 | 8 | 10 |
| --- | --- | --- | --- | --- | --- | --- |
| $y$ | 5 | 4 | 3 | 2 | 1 | 0 |

## All the solutions make a line

Draw those pairs as points, and they stand in a row like soldiers. Connect them, and every point on the line is a solution, and every solution's on the line.

![The line x plus 2y equals 10 on a grid. The six points with whole even x are marked, and the intercepts 10 on the x axis and 5 on the y axis are highlighted. A point beside the line is crossed out.](/figures/rollsline.svg)

In the bakery, only the points with whole numbers count, since nobody sells you half a pretzel. But if it were about kilograms of flour and sugar, the whole line would make sense, at least the part where neither of them is negative. So the equation gives you the line, and the story tells you which part of it you may use.

## Two points are enough

A straight line is fixed by two points. Take the easiest ones: put in $x = 0$, and then $y = 0$. Those are the **intercepts**, where the line cuts the axes.

**Example 1.** $3x - 4y = 12$. For $x = 0$: $y = -3$. For $y = 0$: $x = 4$. Mark $(0, -3)$ and $(4, 0)$, take a ruler, and you're done. A third point's a good check: for $x = 8$, $24 - 4y = 12$, so $y = 3$. Does $(8, 3)$ lie on your line? It should.

**Example 2.** $5x + 2y = 0$. Now both intercepts are the same point, $(0, 0)$. So you need another one. For $x = 2$, $y = -5$.

Two special cases: $y = 3$ is a **horizontal** line, because $x$ may be whatever it likes. And $x = -2$ is a **vertical** one.

## Is this point on it?

**Example 3.** Does $(7, 2)$ lie on $2x - 5y = 4$? You don't need a drawing. Put it in: $14 - 10 = 4$. Yes. And $(1, 1)$? $2 - 5 = -3$. No.

**Example 4.** For which $k$ does the line $kx + 3y = 9$ pass through $(6, -1)$? $6k - 3 = 9$, so $k = 2$.

## The same line in different clothes

$x + 2y = 10$ and $3x + 6y = 30$ are the **same** line. Everything's only been multiplied by 3, and all the same pairs fit. So if you see two equations, look at whether one's just a multiple of the other. That'll be important soon.

## Only whole numbers, please

Sometimes the story asks for whole numbers, and then it becomes a puzzle.

**Example 5.** You've got only \$5 bills and \$2 coins. In how many ways can you pay \$41? $5x + 2y = 41$. Since $2y$ is even and 41 is odd, $5x$ has to be odd, so $x$ is odd: 1, 3, 5 or 7. That gives $y = 18, 13, 8, 3$. So there are four ways.

Notice the pattern: when $x$ goes up by 2, $y$ goes down by 5. Two bills are worth as much as five coins. Once you've found one solution, you can walk along the line to all the others.

**Example 6.** Can you pay \$23 with \$6 and \$4 coupons? $6x + 4y = 23$. The left side's always even. So it's impossible, and you could try until the store closes.

## How much does one thing cost in the other?

**Example 7.** For \$60, a school can buy notebooks at \$3 or folders at \$5. That's $3x + 5y = 60$. The intercepts say: 20 notebooks and no folders, or 12 folders and no notebooks. And each step along the line says: for 3 folders more, you have to give up 5 notebooks. People who study economics call that a budget line. They draw it on their first day at college.

## Your turn

**How many solutions does one linear equation with two unknowns have?** Infinitely many. All of them lie on a straight line.

**Is (2, 5) a solution of 3x + y = 11?** Yes: 6 + 5 = 11.

**Where does 2x + 3y = 18 cut the axes?** At (9, 0) and (0, 6). Put in zero for the other letter.

**What does the graph of x = 4 look like?** A vertical line through 4 on the x-axis. y can be anything.

**Are x − y = 2 and 5x − 5y = 10 different lines?** No. The second is five times the first, so the same pairs fit both.

## What to take away

A solution is a pair (x, y). One equation has infinitely many of them, and together they make a straight line. Draw it with the two intercepts and check with a third point. Multiplying the equation by a number doesn't change the line.
