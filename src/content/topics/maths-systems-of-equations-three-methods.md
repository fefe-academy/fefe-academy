---
title: "Systems of Equations: Three Methods"
level: 2
subject: maths
unit: "G"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two unknowns need two equations. Learn substitution, equating and elimination, see what the lines are doing, and decide in seconds which method is shortest."
---
At a movie theater, 2 adults and 3 children pay 39 euros. Another group of 4 adults and 1 child pays 43 euros. What does each ticket cost? One equation can't tell you. The first group alone could be paying 12 for each adult and 5 for each child, or 9 and 7, among many other prices. Only one pair of prices satisfies both groups, and finding it is called solving a **system of equations**.

$$
\begin{cases} 2x + 3y = 39 \\ 4x + y = 43 \end{cases}
$$

## How does substitution work?

Isolate a letter in one equation and put it into the other. The easiest one to isolate is a letter without a coefficient. From the second equation, $y = 43 - 4x$. Now replace $y$ in the first:

$$
2x + 3(43 - 4x) = 39 \quad \Rightarrow \quad 129 - 10x = 39 \quad \Rightarrow \quad x = 9
$$

Then $y = 43 - 36 = 7$. An adult pays 9 euros and a child pays 7. Keep the parentheses when you substitute, because the 3 has to multiply everything inside.

## How does equating work?

Isolate the same letter in both equations and set the two expressions equal. It is the natural choice when both already begin with "$y =$":

$$
\begin{cases} y = 3x - 5 \\ y = -x + 7 \end{cases} \quad \Rightarrow \quad 3x - 5 = -x + 7 \quad \Rightarrow \quad x = 3, \ y = 4
$$

## How does elimination work?

Multiply the equations so that one letter has opposite coefficients, and then add them. That letter disappears.

$$
\begin{cases} 5x + 2y = 16 \\ 3x - 4y = -6 \end{cases}
$$

Multiply the first by 2 to get $10x + 4y = 32$. Add the second, and the $y$ is gone: $13x = 26$, so $x = 2$. Put it into either equation: $10 + 2y = 16$ and $y = 3$.

Elimination is usually the fastest method when no letter stands alone, because it avoids fractions. Remember to multiply **both** sides of the equation, including the number on the right.

| If you see | Try |
| --- | --- |
| a letter with coefficient 1 or $-1$ | substitution |
| both equations solved for the same letter | equating |
| coefficients larger than 1 everywhere | elimination |

All three give the same answer, so choose whichever looks shortest.

## What does the solution look like on a graph?

Each equation is a straight line. Every point on it is a pair of numbers that satisfies the equation. The solution of the system is the point where the lines cross, since it is the only one on both.

That picture explains the three things that can happen.

- **The lines cross.** There is one solution.
- **They are parallel.** There is no solution. The algebra shows it with something impossible, such as $0 = 5$.
- **They are the same line.** There are infinitely many solutions. The algebra ends in $0 = 0$, because the second equation repeats what the first one said.

You can see it from the coefficients. In $2x - y = 3$ and $4x - 2y = 10$, the left side of the second is twice that of the first, but 10 isn't twice 3. The two lines are parallel.

## How do you set up a system from a problem?

A test has 20 questions. Each right answer gives 3 points and each wrong one takes away 1. Someone answers everything and gets 36 points. How many were right?

There are two unknowns, right answers $r$ and wrong answers $w$, so look for two statements. One counts questions and the other counts points:

$$
\begin{cases} r + w = 20 \\ 3r - w = 36 \end{cases}
$$

Adding the equations gives $4r = 56$ and $r = 14$. So 14 were right and 6 were wrong. Check: $42 - 6 = 36$ points.

### What about boats and rivers?

A boat goes 48 km downstream in 2 hours and returns in 3 hours. How fast is the boat in still water, and how fast is the river? Going down, the river helps, and coming back it gets in the way:

$$
\begin{cases} b + r = 24 \\ b - r = 16 \end{cases}
$$

Add the two: $2b = 40$, so $b = 20$ km/h and $r = 4$ km/h. A sum and a difference of the same two unknowns is the friendliest system there is.

## Your turn

**Why do you need two equations to find two unknowns?** A single linear equation with two unknowns has infinitely many solutions, all the points of a line. The second equation picks the one that lies on its own line too.

**What does it mean if you get $0 = 8$ while solving a system?** It means that the system has no solution. The two equations contradict each other, and their lines are parallel.

**Which method would you choose for $x - 2y = 4$ and $3x + 5y = 1$?** Substitution, because $x$ has a coefficient of 1 in the first equation. You write $x = 4 + 2y$ and put it into the second without creating fractions.

**How do you eliminate $x$ from $2x + 3y = 7$ and $5x - y = 9$?** Multiply the first by 5 and the second by $-2$, so the coefficients of $x$ become 10 and $-10$. When you add the equations, $x$ disappears.

**How do you check the solution of a system?** Put both values into both equations. A pair that satisfies only one of them is a point of one line, and it isn't the solution of the system.

## What to take away

Substitution, equating and elimination all turn two equations with two unknowns into one equation with one unknown. Choose the method that avoids fractions. The solution is the point where two lines cross. Parallel lines give no solution and equal lines give infinitely many. In word problems, look for two different statements, such as one about how many and one about how much.
