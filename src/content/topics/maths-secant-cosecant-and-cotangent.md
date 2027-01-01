---
title: "Secant, Cosecant and Cotangent"
level: 4
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three functions that are only reciprocals, but that make some formulas much shorter. Where they live in the circle, and how to use them."
---
In the year 1569, Gerardus Mercator drew a map of the world on which a sailor could steer by a straight line. For that, he had to pull the circles of latitude apart, more and more, the closer he came to the poles. By how much? By exactly $\frac{1}{\cos\varphi}$. At 60° north, everything on his map is twice as wide as it should be. That's why Greenland looks like a continent. And this $\frac{1}{\cos\varphi}$ has a name.

## Three reciprocals

$$
\sec\alpha = \frac{1}{\cos\alpha} \qquad \csc\alpha = \frac{1}{\sin\alpha} \qquad \cot\alpha = \frac{1}{\tan\alpha} = \frac{\cos\alpha}{\sin\alpha}
$$

Careful: the **secant** belongs to the **cosine**, and the **cosecant** to the **sine**. One "co" each. And $\sec\alpha$ has nothing to do with $\cos^{-1}$: that one's the arccosine, an angle.

**Example 1.** A right triangle 3, 4, 5, with $\alpha$ opposite the 3: $\sin\alpha = \frac 35$, $\csc\alpha = \frac 53$; $\cos\alpha = \frac 45$, $\sec\alpha = \frac 54$; $\tan\alpha = \frac 34$, $\cot\alpha = \frac 43$.

**Example 2.** $\sec 60° = 2$, $\csc 30° = 2$, $\cot 45° = 1$, $\sec 0° = 1$. And $\csc 0°$? $\frac 10$ doesn't exist. Neither does $\sec 90°$.

| | 0° | 30° | 45° | 60° | 90° |
| --- | --- | --- | --- | --- | --- |
| sec | 1 | $\frac{2\sqrt 3}{3}$ | $\sqrt 2$ | 2 | – |
| csc | – | 2 | $\sqrt 2$ | $\frac{2\sqrt 3}{3}$ | 1 |
| cot | – | $\sqrt 3$ | 1 | $\frac{\sqrt 3}{3}$ | 0 |

## Where you can see them

![The unit circle with the vertical tangent at the point 1 0. The line through the center at angle α meets it at the height tan α, and the distance from the center to this point is sec α.](/figures/secline.svg)

Draw the tangent at the point $(1, 0)$. The line at the angle $\alpha$ meets it at the height $\tan\alpha$. And how far is it from the center to this point? By similar triangles, $\sec\alpha$. That's where the names come from: **tangent** is Latin for "touching", and **secant** for "cutting".

Pythagoras in this triangle gives you the two new formulas as a present:

$$
1 + \tan^2\alpha = \sec^2\alpha \qquad 1 + \cot^2\alpha = \csc^2\alpha
$$

Or you divide $\sin^2\alpha + \cos^2\alpha = 1$ by $\cos^2\alpha$, or by $\sin^2\alpha$. 

**Example 3.** $\tan\alpha = 3$, first quadrant: $\sec^2\alpha = 10$, $\cos\alpha = \frac{1}{\sqrt{10}}$, $\sin\alpha = \tan\alpha \cdot \cos\alpha = \frac{3}{\sqrt{10}}$.

**Example 4.** $\csc\alpha = -\frac 53$, third quadrant: $\sin\alpha = -0.6$, $\cos\alpha = -0.8$, $\cot\alpha = \frac 43$.

Since $|\cos\alpha| \le 1$, always $|\sec\alpha| \ge 1$. So $\sec\alpha = 0.7$ is impossible. 

## The graphs

![The graph of the cosine as a dashed wave, and above and below it the branches of the secant, touching it at the tops and bottoms and running off to infinity where the cosine is zero.](/figures/secgraph.svg)

Where the cosine is 1, the secant is 1, too. Where the cosine goes to 0, the secant shoots up to infinity. So at 90°, 270° and so on, there are vertical asymptotes. Between $-1$ and 1, there's nothing. The cotangent looks like a tangent in a mirror: it falls, and its asymptotes are at 0°, 180°, 360°.

## Identities

A recipe that never fails: turn everything into sine and cosine.

**Example 5.** $\tan x + \cot x = \frac{\sin x}{\cos x} + \frac{\cos x}{\sin x} = \frac{\sin^2 x + \cos^2 x}{\sin x\cos x} = \sec x \cdot \csc x$.

**Example 6.** $(\sec x - \tan x)(\sec x + \tan x) = \sec^2 x - \tan^2 x = 1$. So these two are reciprocals of each other. If $\sec x + \tan x = 3$, then $\sec x - \tan x = \frac 13$. Add: $\sec x = \frac 53$, $\cos x = \frac 35$.

**Example 7.** $\frac{\cot x}{\csc x} = \frac{\cos x}{\sin x} \cdot \sin x = \cos x$.

**Example 8.** $\frac{1}{1 - \sin x} + \frac{1}{1 + \sin x} = \frac{2}{1 - \sin^2 x} = 2\sec^2 x$.

## Equations

**Example 9.** $\sec x = 2$: $\cos x = \frac 12$: 60° and 300°. 

**Example 10.** $\sec^2 x = 3\tan x - 1$: $1 + \tan^2 x = 3\tan x - 1$: $t^2 - 3t + 2 = 0$: $\tan x = 1$ or 2: $x = 45°, 225°, 63.4°, 243.4°$. This formula is the bridge between secant and tangent.

**Example 11.** A ladder leans on a wall at the angle $\alpha$ to the ground, with its foot 1.5 m away. Its length's $1.5\sec\alpha$, and it reaches $1.5\tan\alpha$ high. For $\alpha = 70°$: 4.39 m and 4.12 m. So with the secant, you multiply, where otherwise you'd have to divide. In the time before calculators, that was worth gold.

Later, you'll meet them again: the derivative of $\tan x$ is $\sec^2 x$. It's the shortest way to write it.

## Your turn

**What's $\sec\alpha$?** $\frac{1}{\cos\alpha}$.

**Which identity connects the tangent and the secant?** $1 + \tan^2\alpha = \sec^2\alpha$.

**Can $\csc\alpha$ be 0.5?** No. Its absolute value is at least 1.

**Where isn't $\cot\alpha$ defined?** Where the sine is zero: at 0°, 180°, 360° and so on.

**How do you prove most identities with these functions?** By writing everything with sines and cosines.

## What to take away

Secant is one over cosine, cosecant is one over sine, and cotangent is one over tangent. Remember 1 + tan² = sec², and turn everything else into sine and cosine.
