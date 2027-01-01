---
title: "The Dot Product and the Angle Between Vectors"
level: 4
subject: maths
unit: "E"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiply two arrows and get a number that says how much they agree. With it, you can find any angle without a protractor."
---
Two people pull on the same sled. If they pull in the same direction, all of their strength counts. If one of them pulls sideways, a part of it is lost. And if that person stands across from the other at a right angle, they aren't helping at all, no matter how hard they try. So how much do two arrows agree with each other? There's a number for that, and it's surprisingly easy to calculate.

## Two ways to get the same number

$$
\vec u \cdot \vec v = |\vec u| \cdot |\vec v| \cdot \cos\alpha \qquad\qquad \vec u \cdot \vec v = u_1v_1 + u_2v_2
$$

The first says what it **means**, and the second how you **calculate** it. The result's a number, not an arrow.

![Three pairs of arrows: with an acute angle the dot product is positive, with a right angle it is zero, and with an obtuse angle it is negative.](/figures/dotsign.svg)

**Example 1.** $\vec u = (3, 4)$, $\vec v = (5, -1)$: $15 - 4 = 11$.

**Why are they the same?** The cosine rule in the triangle with the sides $\vec u$, $\vec v$ and $\vec u - \vec v$: $|\vec u - \vec v|^2 = |\vec u|^2 + |\vec v|^2 - 2|\vec u||\vec v|\cos\alpha$. With coordinates, the left side is $(u_1 - v_1)^2 + (u_2 - v_2)^2 = |\vec u|^2 + |\vec v|^2 - 2(u_1v_1 + u_2v_2)$. Compare, and you're done.

| Sign | Angle |
| --- | --- |
| positive | less than 90° |
| zero | exactly 90° |
| negative | more than 90° |

## The angle

$$
\cos\alpha = \frac{\vec u \cdot \vec v}{|\vec u| \cdot |\vec v|}
$$

**Example 2.** From above: $\cos\alpha = \frac{11}{5\sqrt{26}} = 0.4315$: $\alpha = 64.4°$.

**Example 3.** $\vec u = (2, 1)$, $\vec v = (-3, 2)$: $\cos\alpha = \frac{-4}{\sqrt 5\sqrt{13}} = -0.496$: 119.7°.

**Example 4.** The angles of a triangle $A(1, 1)$, $B(5, 2)$, $C(2, 5)$. At $A$: $\overrightarrow{AB} = (4, 1)$, $\overrightarrow{AC} = (1, 4)$: $\cos\alpha = \frac{8}{17}$: 61.9°. At $B$: $\overrightarrow{BA} = (-4, -1)$, $\overrightarrow{BC} = (-3, 3)$: $\frac{12 - 3}{\sqrt{17}\sqrt{18}} = 0.5145$: 59.0°. Both arrows have to **start at the corner**. If you take $\overrightarrow{AB}$ at $B$, you'll get the supplementary angle.

## Rules

- $\vec u \cdot \vec v = \vec v \cdot \vec u$
- $\vec u \cdot (\vec v + \vec w) = \vec u \cdot \vec v + \vec u \cdot \vec w$
- $(k\vec u) \cdot \vec v = k(\vec u \cdot \vec v)$
- $\vec u \cdot \vec u = |\vec u|^2$

**Example 5.** $|\vec u| = 3$, $|\vec v| = 2$, and the angle's 60°. Then $\vec u \cdot \vec v = 3$. $|\vec u + 2\vec v|^2 = \vec u \cdot \vec u + 4\vec u \cdot \vec v + 4\vec v \cdot \vec v = 9 + 12 + 16 = 37$: $|\vec u + 2\vec v| = \sqrt{37}$. No coordinates needed.

**Careful:** you can't cancel. From $\vec u \cdot \vec v = \vec u \cdot \vec w$, it doesn't follow that $\vec v = \vec w$. And $(\vec u \cdot \vec v)\vec w$ isn't $\vec u(\vec v \cdot \vec w)$: the first is an arrow along $\vec w$, and the second one along $\vec u$.

**Example 6.** $(1, 0) \cdot (2, 5) = 2 = (1, 0) \cdot (2, -3)$. The sideways part doesn't count, so it can be anything.

## Finding an unknown

**Example 7.** For which $m$ are $(m, 3)$ and $(4, -2)$ perpendicular? $4m - 6 = 0$, $m = 1.5$.

**Example 8.** For which $m$ do $(1, m)$ and $(1, 0)$ form 30°? $\frac{1}{\sqrt{1 + m^2}} = \frac{\sqrt 3}{2}$: $1 + m^2 = \frac 43$: $m = \pm\frac{1}{\sqrt 3}$. Up or down.

**Example 9.** Thales with one line: in a circle with the center $O$ and the diameter $AB$, $\overrightarrow{OA} = \vec a$, $\overrightarrow{OB} = -\vec a$, $\overrightarrow{OC} = \vec c$. Then $\overrightarrow{CA} \cdot \overrightarrow{CB} = (\vec a - \vec c) \cdot (-\vec a - \vec c) = |\vec c|^2 - |\vec a|^2 = 0$. Right angle. Proofs that used to fill half a page.

## Where it's used

**Example 10.** In physics, work: $W = \vec F \cdot \Delta\vec r$. With $\vec F = (30, 10)$ N and $\Delta\vec r = (8, 0)$ m: 240 J. The 10 N upward don't do any work.

**Example 11.** An online store describes each customer by an arrow: how much do they like comedies, and how much thrillers? Anna $(9, 2)$, Tom $(4, 1)$, Lena $(1, 8)$. Anna and Tom: $\cos = \frac{38}{9.22 \cdot 4.12} = 0.9996$: practically the same taste, although Tom watches much less. Anna and Lena: $\frac{25}{9.22 \cdot 8.06} = 0.336$. So the next film for Anna comes from Tom's list. Real systems use arrows with hundreds of components, but it's the same formula.

## Your turn

**What's $(2, -3) \cdot (4, 1)$?** 5.

**What does a dot product of zero mean?** The vectors are perpendicular.

**What's $\vec u \cdot \vec u$?** The square of the length of $\vec u$.

**How do you find the angle at $B$ in a triangle?** With the arrows $\overrightarrow{BA}$ and $\overrightarrow{BC}$, both starting at $B$.

**The dot product is negative. What about the angle?** It's larger than 90°.

## What to take away

Multiply the coordinates in pairs and add: that's the dot product. Divide by both lengths, and you have the cosine of the angle. Zero means perpendicular.
