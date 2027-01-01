---
title: "Systems with One Solution, None or Infinitely Many"
level: 2
subject: maths
unit: "G"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two lines can cross, run side by side or lie on top of each other. The numbers in the equations tell you which, before you solve anything."
---
You solve a system, everything cancels, and at the end it says $0 = 7$. Did you make a mistake? Possibly. But maybe you've done everything right, and the system's trying to tell you something: what you're looking for doesn't exist. Two sentences can contradict each other. "I'm taller than you." "No, I'm taller than you." No amount of algebra will make both of them true.

## Three ways for two lines

Each equation is a line, and a solution is a point that lies on **both** of them. Two lines in a plane can only do three things.

![Three small graphs. In the first, two lines cross in one point. In the second, two lines run parallel and never meet. In the third, both equations give the same line, and every point of it is a solution.](/figures/linecases.svg)

| The lines | Solutions | The system is called |
| --- | --- | --- |
| cross | exactly one | consistent, independent |
| are parallel | none | inconsistent |
| are the same line | infinitely many | dependent |

There's no such thing as exactly two solutions. Straight lines don't meet twice.

## What it looks like when you solve it

**Example 1.** $\begin{cases} 2x - y = 3 \\ 4x - 2y = 10 \end{cases}$ Double the first one: $4x - 2y = 6$. But the second says that the very same thing is 10. Subtract them: $0 = 4$. That's **false**, and no $x$ or $y$ can help. So there's **no solution**.

**Example 2.** $\begin{cases} 2x - y = 3 \\ 4x - 2y = 6 \end{cases}$ Now the second is exactly twice the first. Subtract: $0 = 0$. That's **true**, whatever $x$ and $y$ are. So every point on the line is a solution. Write them as $(x, \; 2x - 3)$ with any $x$: for example $(0, -3)$, $(1, -1)$, $(5, 7)$.

Be careful with the words here. "Infinitely many" doesn't mean "anything goes". $(1, 1)$ isn't a solution. The pair still has to be on the line.

## You can see it in the numbers

Write both equations as $ax + by = c$ and $a'x + b'y = c'$, and compare the numbers that stand under each other.

- $\dfrac{a}{a'} \ne \dfrac{b}{b'}$: the lines have different directions, so there's **one** solution.
- $\dfrac{a}{a'} = \dfrac{b}{b'} \ne \dfrac{c}{c'}$: same direction, different places. **None.**
- $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$: the same line. **Infinitely many.**

**Example 3.** $\begin{cases} 6x + 9y = 12 \\ 4x + 6y = 8 \end{cases}$ $\frac{6}{4} = \frac{9}{6} = \frac{12}{8} = 1.5$. All the same, so infinitely many. Both of them are $2x + 3y = 4$ in disguise.

**Example 4.** $\begin{cases} x - 3y = 2 \\ -2x + 6y = 1 \end{cases}$ $\frac{1}{-2} = \frac{-3}{6}$, but $\frac{2}{1}$ is something else. None.

You can see the same in $y = mx + b$. Different slopes $m$: one point. The same slope and different $b$: parallel. Both the same: one line.

## Made to order

**Example 5.** For which $k$ does $\begin{cases} 3x + ky = 6 \\ x + 2y = 5 \end{cases}$ have no solution? We need $\frac{3}{1} = \frac{k}{2}$, so $k = 6$. And $\frac{6}{5}$ isn't 3, so the lines are really different. For every other $k$, there's exactly one solution.

**Example 6.** For which $a$ and $b$ does $\begin{cases} 2x + ay = 8 \\ 3x - 6y = b \end{cases}$ have infinitely many? $\frac{2}{3} = \frac{a}{-6}$ gives $a = -4$, and $\frac{2}{3} = \frac{8}{b}$ gives $b = 12$.

## In real life

**Example 7.** Two taxis. The first costs \$4 to get in and \$2 for each kilometer, the second costs \$6 to get in and \$2 for each kilometer. When do they cost the same? $y = 2x + 4$ and $y = 2x + 6$. The same slope, so never. The second is always \$2 more expensive. If somebody asks you for the break-even point, "there isn't one" is a correct and useful answer.

**Example 8.** Somebody tells you: "Two coffees and four cookies cost \$14. One coffee and two cookies cost \$7." How much is a coffee? You can't find out. The second sentence is just half of the first one, so you've really only got **one** piece of information. Ask for another receipt. In the police reports of detective stories, that happens all the time: two witnesses, and it turns out that one of them was only repeating what the other one said.

And if the second receipt had said \$8? Then somebody's got the price wrong, because the two sentences contradict each other.

## Your turn

**You get 0 = −5 while solving. What does that mean?** The system has no solution. The lines are parallel.

**You get 0 = 0. What does that mean?** Both equations describe the same line, so there are infinitely many solutions, all the points on it.

**Can two straight lines meet in exactly two points?** No. If they share two points, they're the same line.

**How many solutions do x + y = 4 and 3x + 3y = 15 have?** None. Divide the second by 3: x + y = 5, and that contradicts the first.

**How do you see one solution in y = mx + b?** The slopes are different, so the lines must cross somewhere.

## What to take away

Crossing lines: one solution. Parallel lines: none, and you end up with something false. The same line: infinitely many, and you end up with 0 = 0. Compare the quotients of the coefficients to know it in advance.
