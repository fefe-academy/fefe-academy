---
title: "Systems of Trigonometric Equations"
level: 4
subject: maths
unit: "C"
order: 11
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two angles, two equations. Substitute, add, or square, and keep track of all the turns. From simple pairs to a robot arm."
---
A robot arm on a table has two joints. The upper arm is 40 cm long, the forearm 30. The hand should grab a cup at the point (50, 20). By how much does each motor have to turn? Two unknown angles, and two equations, one for forward and one for up. Every time a robot takes something off a belt, a small computer has solved a system like the ones on this page. It does so a thousand times a second.

## Type 1: treat them like letters

**Example 1.** $\begin{cases} \sin x + \cos y = 1 \\ \sin x - \cos y = 0 \end{cases}$. Add: $2\sin x = 1$, $\sin x = \frac 12$, and $\cos y = \frac 12$. $x = 30°$ or 150°, $y = 60°$ or 300°. Every $x$ goes with every $y$: **four** pairs in a full turn.

**Example 2.** $\begin{cases} 2\sin x + 3\tan y = 4 \\ 4\sin x - \tan y = 1 \end{cases}$. $u = \sin x$, $v = \tan y$: three times the second plus the first: $14u = 7$, $u = \frac 12$, $v = 1$. $x = 30°, 150°$; $y = 45°, 225°$.

If you'd gotten $u = 1.4$, there wouldn't be a solution. A sine can't do that. So always look at whether the values are allowed.

## Type 2: one equation gives a simple connection

**Example 3.** $\begin{cases} x + y = 90° \\ \sin x + \sin y = \sqrt 2 \end{cases}$. $y = 90° - x$: $\sin x + \cos x = \sqrt 2$. Squared: $1 + \sin 2x = 2$, $2x = 90°$, $x = 45°$, $y = 45°$.

**Example 4.** $\begin{cases} x - y = 60° \\ \cos x + \cos y = \frac 32 \end{cases}$. Here, sums into products: $2\cos\frac{x + y}{2}\cos 30° = \frac 32$: $\cos\frac{x + y}{2} = \frac{\sqrt 3}{2}$: $\frac{x + y}{2} = \pm 30°$. $x + y = 60°$: $(60°, 0°)$. $x + y = -60°$: $(0°, -60°)$.

![Two arrows of length 1 in the unit circle with 60 degrees between them. Their sum has the horizontal component one and a half.](/figures/twoarms.svg)

## Type 3: square and add

If $\sin$ and $\cos$ of the same angle stand in different equations, then make $\sin^2 + \cos^2 = 1$ out of them, and the angle's gone.

**Example 5.** $\begin{cases} r\cos\alpha = 5 \\ r\sin\alpha = 12 \end{cases}$. Squared and added: $r^2 = 169$, $r = 13$. Divided: $\tan\alpha = 2.4$, $\alpha = 67.4°$. That's how you turn components back into length and direction.

**Example 6.** $\begin{cases} \sin x = 2\sin y \\ \cos x = \frac 12\cos y \end{cases}$. Square and add: $1 = 4\sin^2 y + \frac 14\cos^2 y = 4\sin^2 y + \frac 14 - \frac 14\sin^2 y$: $\sin^2 y = \frac{0.75}{3.75} = 0.2$: $\sin y = \pm 0.447$, $y = 26.6°$ in the first quadrant, and $\sin x = 0.894$, $x = 63.4°$.

In the first quadrant, that's all. In a full turn, there's a partner in every quadrant: both angles have to lie in the **same** one, since the signs of both sines and of both cosines agree.

## Type 4: sums and differences

**Example 7.** $\begin{cases} \sin x\cos y = \frac 34 \\ \cos x\sin y = \frac 14 \end{cases}$. Add: $\sin(x + y) = 1$. Subtract: $\sin(x - y) = \frac 12$. So $x + y = 90°$ and $x - y = 30°$ (or 150°): $(60°, 30°)$ or $(120°, -30°)$.

If you recognize the pieces of an addition formula, then half the work's done.

**Example 8.** $\begin{cases} \tan x + \tan y = 2 \\ x + y = 90° \end{cases}$. $\tan y = \frac{1}{\tan x}$: $t + \frac 1t = 2$, $t = 1$: $x = y = 45°$.

## The robot arm

![A robot arm with two links of 40 and 30 centimeters, with the angles α at the base and β at the elbow, reaching for a cup at the point 50, 20.](/figures/robotarm.svg)

**Example 9.** Let $\alpha$ be the direction of the upper arm, and $\theta$ the direction of the forearm, both from the horizontal:

$$
\begin{cases} 40\cos\alpha + 30\cos\theta = 50 \\ 40\sin\alpha + 30\sin\theta = 20 \end{cases}
$$

Square and add: $1600 + 900 + 2400\cos(\alpha - \theta) = 2900$. So $\cos(\alpha - \theta) = \frac 16$: the elbow's bent by 80.4°. 

The distance to the cup is $\sqrt{2900} = 53.9$ cm, in the direction $\arctan\frac{20}{50} = 21.8°$. In the triangle arm, forearm, distance, the angle at the shoulder follows from the cosine rule: $\cos\varphi = \frac{1600 + 2900 - 900}{2 \cdot 40 \cdot 53.85} = 0.8357$, 33.3°. So $\alpha = 21.8° + 33.3° = 55.1°$, and $\theta = 55.1° - 80.4° = -25.3°$. 

There's a second solution with the elbow down: $\alpha = -11.5°$. Your own arm has this problem, too. Your brain chooses one without asking you.

**Example 10.** When can't it reach? If $\cos(\alpha - \theta)$ comes out larger than 1 or smaller than $-1$: farther than 70 cm, or closer than 10 cm. So what it can reach is a ring.

## Your turn

**$\sin x = \frac 12$ and $\cos y = 0$. How many pairs are there in a full turn?** Four: two values of $x$ times two of $y$.

**How do you get rid of an angle that appears once as a sine and once as a cosine?** Square both equations and add them.

**You know $\sin x\cos y$ and $\cos x\sin y$. What do you do?** Add and subtract, to get $\sin(x + y)$ and $\sin(x - y)$.

**You get $\cos y = 1.2$. What follows?** There's no solution.

**How do you find $r$ from $r\cos\alpha = 3$ and $r\sin\alpha = 4$?** Square and add: $r = 5$.

## What to take away

Treat sines and cosines as unknowns, substitute a simple relation, or square and add. Recognize the addition formulas, and at the end, write down all the pairs in the turn you were asked for.
