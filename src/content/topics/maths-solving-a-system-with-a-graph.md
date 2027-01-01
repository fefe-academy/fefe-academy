---
title: "Solving a System with a Graph"
level: 1
subject: maths
unit: "K"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two equations, two lines, and one point where they meet. Learn to find the answer with a ruler, and to see at a glance when there isn't one."
---
Two taxi companies work in a town. The blue one charges \$4 to start and \$1 a kilometer. The yellow one charges nothing to start but \$2 a kilometer. Which one's cheaper? It depends on how far you're going. If you draw both prices as lines, they'll cross somewhere. Left of that point, yellow is cheaper, and right of it, blue is. And exactly **at** that point, they cost the same. Finding a crossing like that is called *solving a system of equations*.

## What's a system?

Two equations that have to be true **at the same time**, with the same unknowns:

$$
y = x + 4
$$

$$
y = 2x
$$

For the first one alone, there are infinitely many pairs. For the second one, too. But we're looking for a pair that solves **both**.

Each equation is a line. A pair that solves the first one lies on the first line. A pair that solves the second one lies on the second line. So a pair that solves both must lie on **both lines**. And that's only possible where they cross.

![Two lines in a coordinate plane, one for y equals x plus 4 and one for y equals 2x. They cross at the point 4 and 8.](/figures/crossinglines.svg)

## How do you do it?

1. Get $y$ alone in both equations.
2. Make a small table for each, with two or three points.
3. Draw both lines carefully, with a ruler.
4. Read off the point where they cross.
5. **Check it in both equations.**

**Example 1.** The taxis:

| $x$ (km) | blue: $x + 4$ | yellow: $2x$ |
| --- | --- | --- |
| 0 | 4 | 0 |
| 2 | 6 | 4 |
| 4 | **8** | **8** |
| 6 | 10 | 12 |

They cross at $(4, 8)$. So for 4 km, you pay \$8 in both. In the table, you can even see it without drawing. But usually the crossing isn't in your table, and then the drawing shows you where to look.

**Example 2.** $x + y = 7$ and $x - y = 1$. First $y = 7 - x$, then $y = x - 1$. Points on the first line: $(0, 7)$ and $(7, 0)$. Points on the second: $(1, 0)$ and $(5, 4)$. They cross at $(4, 3)$. Check: $4 + 3 = 7$ ✓ and $4 - 3 = 1$ ✓

**Example 3.** $2x + y = 8$ and $y = x - 1$. Points on the first one: $(0, 8)$ and $(4, 0)$. On the second one: $(0, -1)$ and $(4, 3)$. They cross at $(3, 2)$. Check: $6 + 2 = 8$ ✓ and $2 = 3 - 1$ ✓

If you check only one of the equations, you've only shown that your point is on *that* line. It has to be on both.

## Do two lines always cross?

Take a pencil and try to draw two lines that don't. There are exactly three ways in which two lines can lie.

| The lines | Solutions | Example |
| --- | --- | --- |
| cross | exactly **one** | $y = x + 4$, $y = 2x$ |
| are parallel | **none** | $y = 2x + 1$, $y = 2x - 3$ |
| lie on top of each other | **infinitely many** | $x + y = 3$, $2x + 2y = 6$ |

**Example 4.** $y = 2x + 1$ and $y = 2x - 3$. Both of them climb by 2 with every step to the right, so they stay 4 apart forever. No pair can solve both. It's clear from the equations, too: twice a number plus 1 can't be the same as twice that number minus 3.

**Example 5.** $x + y = 3$ and $2x + 2y = 6$. The second one is just the first one doubled. It doesn't tell you anything new. It's like somebody who says: "It's Monday. And by the way, tomorrow's Tuesday."

So before you draw, look at the equations. If the number in front of $x$ is the same in both (after you've got $y$ alone), they're parallel or identical.

## What's a graph good at, and what isn't it good at?

It shows you the **whole story** at a glance: which one's cheaper, where it changes, and by how much. No calculation can do that as well.

But you can't read it very exactly. If two lines cross at $(2.43, 5.57)$, you'll read 2.4 and 5.6 with good eyes. And if they cross at a very small angle, a pencil line's width can move the answer by half a unit. So use the drawing to see **roughly** where it is, and calculate if you need to know exactly. The next two lessons are about that.

**Example 6.** *Two hikers are on the same path. Ana starts at the hut and walks 4 km/h. Ben is already 6 km further along, but he only does 2.5 km/h. When does she catch up?* With $t$ for the hours and $d$ for the distance from the hut: $d = 4t$ and $d = 6 + 2.5t$. In the graph, the lines cross at $t = 4$ and $d = 16$. After 4 hours, 16 km from the hut. Before that, Ben's line is above, so he's ahead. Afterward it's Ana's.

**Example 7.** *A candle 20 cm tall burns down by 2 cm an hour, and water drips into a glass and rises by 0.5 cm an hour, from 5 cm.* $h = 20 - 2t$ and $h = 5 + 0.5t$. One line falls and the other one rises. They cross at $t = 6$, at a height of 8 cm.

## Your turn

**What does it mean to solve a system?** To find a pair of numbers that makes both equations true at the same time.

**Where's the solution in the graph?** At the point where the two lines cross.

**What can you say about a system if the lines are parallel?** It has no solution.

**How many points do you need to draw a line?** Two, and a third one as a check.

**What's the weakness of the graph method?** You can only read the answer roughly.

## What to take away

A system is two equations that must be true together. Each one is a line, and the solution is the point that lies on both. Lines that cross give one solution, parallel lines none, and identical lines infinitely many. A graph shows the whole story, but you can only read it roughly, so check the point in both equations.
