---
title: "Polar Form: Length and Angle"
level: 4
subject: maths
unit: "D"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every complex number is an arrow with a length and a direction. Seen like that, multiplying becomes turning, and hard calculations become easy ones."
---
"Walk 3 km east and then 4 km north." Or: "Walk 5 km in that direction." Both of them lead to the same place. The first is good if the streets form a grid. The second is what a bird would say. Complex numbers speak both languages as well. Up to now, you've spoken to them only in the first one. Once you know the second, you'll understand what multiplying really does.

## Two languages

$z = a + bi$ is the **binomial form**. With the modulus $r = |z|$ and the **argument** $\alpha$, the angle with the positive real axis:

$$
z = r(\cos\alpha + i\sin\alpha) = r_\alpha
$$

![An arrow in the complex plane with the length r and the angle α. Its horizontal part is r cos α and its vertical part r sin α.](/figures/polarnum.svg)

- From polar to binomial: $a = r\cos\alpha$, $b = r\sin\alpha$.
- From binomial to polar: $r = \sqrt{a^2 + b^2}$, $\tan\alpha = \frac ba$, **and look at the quadrant**.

**Example 1.** $4_{60°} = 4(\cos 60° + i\sin 60°) = 2 + 2\sqrt 3\,i$.

**Example 2.** $1 + i$: $r = \sqrt 2$, $\alpha = 45°$: $\sqrt 2_{45°}$.

**Example 3.** $-3 + 4i$: $r = 5$. The calculator says $\arctan\left(-\frac 43\right) = -53.1°$. But the number's in the second quadrant! So $180° - 53.1° = 126.9°$: $5_{126.9°}$. The tangent can't tell opposite arrows apart, so you've got to do it.

| Number | On which axis | Polar |
| --- | --- | --- |
| 5 | real, right | $5_{0°}$ |
| $2i$ | imaginary, up | $2_{90°}$ |
| $-3$ | real, left | $3_{180°}$ |
| $-i$ | imaginary, down | $1_{270°}$ |

For these, nobody needs a formula. Just look. The modulus is never negative, so $-3$ is $3_{180°}$, and not $-3_{0°}$.

## Multiplying is turning

$$
r_\alpha \cdot s_\beta = (r \cdot s)_{\alpha + \beta} \qquad \frac{r_\alpha}{s_\beta} = \left(\frac rs\right)_{\alpha - \beta}
$$

**Lengths are multiplied, angles are added.**

**Why?** $(\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta) = (\cos\alpha\cos\beta - \sin\alpha\sin\beta) + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta)$. And those are precisely the addition formulas: $\cos(\alpha + \beta) + i\sin(\alpha + \beta)$. If you ever forget them, multiply two complex numbers, and there they are.

![A triangle in the complex plane and the same triangle after being multiplied by 2 at 90 degrees: twice as large and turned by a quarter turn.](/figures/turnmult.svg)

**Example 4.** $3_{40°} \cdot 2_{75°} = 6_{115°}$. $\frac{12_{200°}}{4_{50°}} = 3_{150°}$.

**Example 5.** To multiply by $i = 1_{90°}$ means: a quarter turn. Two of them make half a turn, and that's $-1$. So $i^2 = -1$ isn't a mystery anymore. It's two quarter turns.

**Example 6.** Turn the point $(4, 1)$ around the origin by 90°: $(4 + i) \cdot i = -1 + 4i$: $(-1, 4)$. And by 60°: $(4 + i)\left(\frac 12 + \frac{\sqrt 3}{2}i\right) = (2 - 0.866) + (3.464 + 0.5)i$: $(1.13, 3.96)$. Every video game does this all the time.

**Example 7.** An equilateral triangle has the corners $A = 1 + i$ and $B = 5 + 2i$. Where's $C$? Turn the arrow $AB = 4 + i$ by 60° and attach it to $A$: $C = 1 + i + 1.13 + 3.96i = 2.13 + 4.96i$. Or by $-60°$, for the other side.

## Which form when?

| You want to | Take |
| --- | --- |
| add, subtract | binomial |
| multiply, divide | either |
| powers, roots, turning | polar |

**Example 8.** $\frac{(1 + i) \cdot \sqrt 3_{20°}}{2_{-10°}}$: $\frac{\sqrt 2_{45°} \cdot \sqrt 3_{20°}}{2_{-10°}} = \left(\frac{\sqrt 6}{2}\right)_{75°}$.

**Example 9.** The conjugate of $r_\alpha$ is $r_{-\alpha}$, and the opposite is $r_{\alpha + 180°}$. The inverse is $\left(\frac 1r\right)_{-\alpha}$. So a number outside the unit circle has its inverse inside.

**Example 10.** $z^3$ for $z = 2_{50°}$: $2_{50°} \cdot 2_{50°} \cdot 2_{50°} = 8_{150°}$. You can see already what the rule for powers will be.

## What a whole equation looks like

**Example 11.** $|z| = 3$ is a circle with the radius 3. $\arg z = 45°$ is a ray. $|z - 2i| = 1$: all the numbers with the distance 1 from $2i$: a circle around $2i$. And $|z - 1| = |z + i|$: equally far from 1 and from $-i$: a straight line, the perpendicular bisector: $y = -x$. In complex numbers, a length with a minus inside is always a distance.

**Example 12.** In electricity, a voltage that swings is described as an arrow that turns: its length's the peak, and its angle says how far it's ahead. Two of them, $3_{0°}$ and $4_{90°}$: $3 + 4i = 5_{53.1°}$. So together, they only reach 5 and not 7, because their peaks don't come at the same moment.

## Your turn

**What's the modulus and the argument of $2i$?** 2 and 90°.

**What's $2_{30°} \cdot 5_{100°}$?** $10_{130°}$.

**What happens to an arrow if you multiply it by $i$?** It turns by 90° counterclockwise.

**Why isn't $\tan\alpha = \frac ba$ enough?** Because opposite arrows have the same tangent. You need the quadrant.

**What's $6_{90°}$ in binomial form?** $6i$.

## What to take away

Length and angle describe a complex number just as well as its two parts. When you multiply, the lengths multiply and the angles add: multiplying is turning and stretching.
