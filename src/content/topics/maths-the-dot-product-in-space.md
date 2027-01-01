---
title: "The Dot Product in Space"
level: 5
subject: maths
unit: "H"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiply two vectors in space and get a number that knows about angles and shadows. Learn to test for right angles, to calculate projections and to find unknown components."
---
A solar panel delivers the most power when the sun hits it head on. If the rays come in at a slant, it's less, and if they only graze the surface, it's nothing. The sun moves, the panel's tilted, and the roof isn't facing south. How much of the light counts? You need something that takes two arrows in space and tells you how much they agree. That something has existed since the 1880s, and it needs three multiplications.

## Two ways to calculate it

$$
\vec u\cdot\vec v = u_1v_1 + u_2v_2 + u_3v_3 = |\vec u|\,|\vec v|\cos\alpha
$$

The left side is easy to calculate, and the right side tells you what it means. Put them together, and you get the angle.

**Example 1.** $\vec u = (1, 2, 2)$, $\vec v = (4, 0, 3)$: $\vec u\cdot\vec v = 4 + 0 + 6 = 10$, $|\vec u| = 3$, $|\vec v| = 5$: $\cos\alpha = \frac{10}{15}$: $\alpha = 48.2^\circ$.

| $\vec u\cdot\vec v$ | Angle |
| --- | --- |
| positive | acute |
| zero | $90^\circ$ |
| negative | obtuse |

![A tilted solar panel with its normal arrow and the sun's rays. The angle between the two arrows is marked, and a smaller arrow shows the part of the light that counts.](/figures/sunpanel.svg)

## The right-angle test

**Two vectors that aren't zero are perpendicular exactly when their dot product is 0.**

**Example 2.** For which $m$ is $(2, m, -1) \perp (3, -2, m)$? $6 - 2m - m = 0$: $m = 2$.

**Example 3.** Is the triangle $A(1, 0, 2)$, $B(3, 1, 4)$, $C(0, 4, 1)$ right-angled? $\overrightarrow{AB} = (2, 1, 2)$, $\overrightarrow{AC} = (-1, 4, -1)$: $-2 + 4 - 2 = 0$. Yes, at $A$. Without a protractor and without Pythagoras.

**Example 4.** Find all the vectors perpendicular to $(1, 2, -1)$. $x + 2y - z = 0$. In the plane, there was only one direction. In space, there's a whole **plane** full of them. And there you have a first hint of what the equation of a plane really says.

**Example 5.** Find a vector perpendicular to both $(1, 1, 0)$ and $(0, 1, 2)$. $x + y = 0$, $y + 2z = 0$: with $z = 1$: $y = -2$, $x = 2$: $(2, -2, 1)$. Length 3. The next lesson has a faster way.

## Rules

- $\vec u\cdot\vec v = \vec v\cdot\vec u$
- $\vec u\cdot(\vec v + \vec w) = \vec u\cdot\vec v + \vec u\cdot\vec w$
- $(k\vec u)\cdot\vec v = k(\vec u\cdot\vec v)$
- $\vec u\cdot\vec u = |\vec u|^2$

But $(\vec u\cdot\vec v)\,\vec w \ne \vec u\,(\vec v\cdot\vec w)$. On the left, you've got a multiple of $\vec w$, on the right, one of $\vec u$. And you can't "cancel" a vector: from $\vec u\cdot\vec v = \vec u\cdot\vec w$ it only follows that $\vec u \perp (\vec v - \vec w)$.

**Example 6.** $|\vec u| = 3$, $|\vec v| = 4$, and the angle between them is $60^\circ$. How long is $2\vec u - \vec v$? Square it: $|2\vec u - \vec v|^2 = 4\cdot9 - 4\,\vec u\cdot\vec v + 16 = 36 - 24 + 16 = 28$: $\sqrt{28} = 5.29$. You don't know a single component, and you don't need any. The trick is always the same: **square the length**.

**Example 7.** $|\vec a| = |\vec b|$. Show that $\vec a + \vec b$ and $\vec a - \vec b$ are perpendicular. $(\vec a + \vec b)\cdot(\vec a - \vec b) = |\vec a|^2 - |\vec b|^2 = 0$. In plain words: the diagonals of a rhombus cross at right angles. One line of algebra for a theorem that Euclid needed a whole page for.

## The shadow

The **projection** of $\vec u$ on $\vec v$ is the shadow that $\vec u$ casts on the line of $\vec v$:

$$
\text{length: } \frac{\vec u\cdot\vec v}{|\vec v|} \qquad \text{vector: } \frac{\vec u\cdot\vec v}{|\vec v|^2}\,\vec v
$$

**Example 8.** $\vec u = (3, 1, 5)$ on $\vec v = (1, 2, 2)$: $\vec u\cdot\vec v = 15$; length $\frac{15}3 = 5$; vector $\frac{15}9(1, 2, 2) = \left(\frac53, \frac{10}3, \frac{10}3\right)$. The rest, $\vec u - \text{projection} = \left(\frac43, -\frac73, \frac53\right)$, is perpendicular to $\vec v$: $\frac43 - \frac{14}3 + \frac{10}3 = 0$ ✓.

![An arrow in space and its shadow on a line. A dashed connection meets the line at a right angle and shows the rest.](/figures/shadowarrow.svg)

So you can split every arrow into a part **along** a direction and a part **across** it. That's how you get the weight's pull down a slope, or the wind that helps a cyclist.

**Example 9.** A force $\vec F = (20, 10, -5)$ N pulls a box from $A(1, 0, 2)$ to $B(4, 2, 2)$ (in meters). The work is $\vec F\cdot\overrightarrow{AB} = 60 + 20 + 0 = 80$ J. Only the part along the path counts.

**Example 10.** The panel: normal $(0, 1, 2)$, direction to the sun $(1, 2, 2)$. $\cos\alpha = \frac6{3\sqrt5} = 0.894$. It gets 89% of the full power.

## Angles with the axes

$\cos\alpha = \frac{u_1}{|\vec u|}$, $\cos\beta = \frac{u_2}{|\vec u|}$, $\cos\gamma = \frac{u_3}{|\vec u|}$, and their squares always add up to 1. So you can't choose the three angles freely.

**Example 11.** An arrow makes $60^\circ$ with the $x$-axis and $45^\circ$ with the $y$-axis. With the $z$-axis? $\frac14 + \frac12 + \cos^2\gamma = 1$: $\cos\gamma = \pm\frac12$: $60^\circ$ or $120^\circ$.

**Example 12.** The space diagonal of a cube: $(1, 1, 1)$ with an edge $(1, 0, 0)$: $\cos\alpha = \frac1{\sqrt3}$: $54.7^\circ$. And two space diagonals, $(1, 1, 1)$ and $(1, 1, -1)$: $\cos\alpha = \frac13$: $70.5^\circ$. Half of a methane molecule's angle hides in there: $180^\circ - 70.5^\circ = 109.5^\circ$.

## Your turn

**What kind of thing is $\vec{u} \cdot \vec{v}$?** A number, not a vector.

**The dot product is negative. What does that say?** The angle between the two vectors is larger than $90^\circ$.

**How do you find $|\vec{u} + \vec{v}|$ if you know the lengths and the angle?** Square it: $|\vec{u}|^2 + 2 \vec{u} \cdot \vec{v} + |\vec{v}|^2$.

**How long is the projection of $\vec{u}$ on $\vec{v}$?** $\frac{\vec{u} \cdot \vec{v}}{|\vec{v}|}$.

**How many directions in space are perpendicular to one vector?** Infinitely many. They fill a plane.

## What to take away

Multiply components and add: a number that's zero for right angles. Divided by the lengths, it's the cosine; divided by one length, it's a shadow.
