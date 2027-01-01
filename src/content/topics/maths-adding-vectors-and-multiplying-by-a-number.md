---
title: "Adding Vectors and Multiplying by a Number"
level: 3
subject: maths
unit: "G"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Join arrows tip to tail, or simply add their components. Learn what stretching does, when two vectors are parallel, and how to build any vector out of two others."
---
You swim straight across a river, as hard as you can, and you still arrive a good bit downstream. What went wrong? Nothing. You did swim straight. But the river swam, too. Your path's the sum of two arrows, yours and the river's, and neither of them asked the other.

## Tip to tail

To **add** two vectors, hang the second one onto the tip of the first. The sum goes from the first tail to the last tip. In numbers, you add the components:

$$
(a, b) + (c, d) = (a + c, \; b + d)
$$

![Two arrows joined tip to tail with their sum drawn from start to end. Next to it is the parallelogram built by the same two arrows, with the sum as its diagonal.](/figures/tipgram.svg)

**Example 1.** You swim at 1.2 m/s across the river, and the river flows at 0.9 m/s: $(0, 1.2) + (0.9, 0) = (0.9, 1.2)$. Your speed over the ground's $\sqrt{0.81 + 1.44} = 1.5$ m/s. If the river's 60 m wide, it takes you 50 s, and you arrive 45 m downstream.

The order doesn't matter: $\vec a + \vec b = \vec b + \vec a$. In the parallelogram, you can see both ways. They lead to the same corner.

But lengths can't simply be added. $1.2 + 0.9$ is 2.1, not 1.5. They only add up if both arrows point in the same direction.

**Subtracting** means adding the opposite: $\vec a - \vec b = \vec a + (-\vec b)$. If both start at the same point, then $\vec a - \vec b$ goes from the tip of $\vec b$ to the tip of $\vec a$.

**Example 2.** $(5, 2) - (1, 6) = (4, -4)$. Check: $(1, 6) + (4, -4) = (5, 2)$.

## Stretching

Multiply a vector by a number, and both components are multiplied: $k \cdot (a, b) = (ka, kb)$. The length's multiplied by $|k|$.

| $k$ | What happens |
| --- | --- |
| 3 | three times as long |
| ½ | half as long |
| −1 | turned around |
| −2 | turned around, twice as long |
| 0 | nothing left, $(0, 0)$ |

**Example 3.** $3 \cdot (2, -1) - 2 \cdot (-4, 5) = (6, -3) + (8, -10) = (14, -13)$.

Two vectors are **parallel** if one's a multiple of the other. Then their components are in the same ratio.

**Example 4.** Is $(6, -9)$ parallel to $(-4, 6)$? $\frac{6}{-4} = -1.5$ and $\frac{-9}{6} = -1.5$. Yes, and they point in opposite directions. And $(6, -9)$ to $(4, 6)$? $1.5$ and $-1.5$: no.

**Example 5.** For which $m$ is $(m, 4)$ parallel to $(3, -6)$? $\frac m3 = \frac{4}{-6}$, $m = -2$. You can also multiply crosswise: $-6m = 12$.

## Building blocks

Take two vectors that aren't parallel. With stretching and adding, you can reach **every** point of the plane. Such a pair is called a **basis**, and $x\vec a + y\vec b$ is a **linear combination**.

![A slanted grid made from copies of two vectors a and b. The vector v is reached with 2 times a plus 1.5 times b.](/figures/lincomb.svg)

**Example 6.** Write $\vec v = (7, 4)$ with $\vec a = (2, -1)$ and $\vec b = (1, 2)$. $x(2, -1) + y(1, 2) = (7, 4)$ is a system: $2x + y = 7$ and $-x + 2y = 4$. $x = 2$, $y = 3$. So $\vec v = 2\vec a + 3\vec b$.

**Example 7.** In a triangle $ABC$, let $\vec u = \overrightarrow{AB}$ and $\vec w = \overrightarrow{AC}$. Then $\overrightarrow{BC} = \vec w - \vec u$: go back from $B$ to $A$, then on to $C$. And the middle of $BC$ is reached from $A$ with $\vec u + \frac 12(\vec w - \vec u) = \frac 12\vec u + \frac 12\vec w$. You can go to any point in a figure along arrows that you already know, just like through the streets of a city.

## Forces

**Example 8.** Three ropes pull at a ring: $\vec F_1 = (30, 40)$, $\vec F_2 = (-50, 10)$ and $\vec F_3$, all in newtons. The ring doesn't move. So they add up to $(0, 0)$, and $\vec F_3 = (20, -50)$. Its magnitude's $\sqrt{2900} = 53.9$ N. Nobody had to measure the third rope.

**Example 9.** The swimmer wants to arrive exactly across. So she has to swim against the current a bit. Her velocity's $(-0.9, y)$ with a length of 1.2: $y = \sqrt{1.44 - 0.81} = 0.794$ m/s. Now it takes her $\frac{60}{0.794} = 75.6$ s instead of 50, but she lands at her towel.

Look at the swimmer once more. She's traded a little bit of time for the right place. With vectors, you can work that out before you even get wet. Pilots do the same with the wind, and captains do it with the tide, every single day.

## Your turn

**What's $(3, -2) + (-5, 6)$?** $(-2, 4)$.

**Is $|\vec a + \vec b|$ always $|\vec a| + |\vec b|$?** No, only if they point in the same direction. Otherwise, it's less.

**What does multiplying by $-2$ do?** The arrow turns around and gets twice as long.

**When are two vectors parallel?** When one is a multiple of the other, so their components are proportional.

**Where does $\vec a - \vec b$ go if both start at the same point?** From the tip of $\vec b$ to the tip of $\vec a$.

## What to take away

Add components, or join arrows tip to tail. A number stretches the arrow and a minus turns it around, and two vectors that aren't parallel can build all the others.
