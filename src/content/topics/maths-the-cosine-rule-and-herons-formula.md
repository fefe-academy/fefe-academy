---
title: "The Cosine Rule and Heron's Formula"
level: 4
subject: maths
unit: "C"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Pythagoras for every triangle, not only for right ones, and a formula nearly two thousand years old that finds the area from the three sides alone."
---
Open a door halfway and measure from the edge of the door to the frame. Open it more, and this distance gets bigger. The door hasn't grown, and neither has the frame. It's only the angle. At 90°, good old Pythagoras would tell you the distance. And at 50°, or at 130°? Then somebody has to correct him a bit, and that's what this page is about.

## The cosine rule

$$
c^2 = a^2 + b^2 - 2ab\cos\gamma
$$

- $\gamma = 90°$: $\cos\gamma = 0$: Pythagoras.
- $\gamma < 90°$: something's taken away. The door's closing.
- $\gamma > 90°$: $\cos\gamma$ is negative, so something's added.

![A door seen from above in three positions: 50, 90 and 130 degrees. The distance from its edge to the frame grows with the angle.](/figures/doorangle.svg)

**Why?** With vectors, it's one line. $\vec c = \vec a - \vec b$, so $|\vec c|^2 = |\vec a|^2 + |\vec b|^2 - 2\vec a \cdot \vec b$, and $\vec a \cdot \vec b = ab\cos\gamma$. Without vectors: put $C$ at the origin and $B$ at $(a, 0)$. Then $A = (b\cos\gamma, b\sin\gamma)$, and the distance $AB$ gives the same result.

**Example 1.** $a = 5$, $b = 8$, $\gamma = 60°$: $c^2 = 25 + 64 - 80 \cdot \frac 12 = 49$, $c = 7$.

**Example 2.** $a = 5$, $b = 8$, $\gamma = 120°$: $c^2 = 89 + 40 = 129$, $c = 11.36$.

Be careful with the order of operations: $89 - 80\cos 60°$ isn't $9\cos 60°$. First multiply!

## Three sides

Turned around:

$$
\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}
$$

**Example 3.** Sides 7, 9, 12. The largest angle's opposite the 12: $\cos\gamma = \frac{49 + 81 - 144}{126} = -0.111$: $\gamma = 96.4°$. Begin with the largest one. If it's found, the other two are acute, and you can take the sine rule for them without any danger.

**Example 4.** Is a triangle 8, 11, 13 acute? $64 + 121 - 169 = 16 > 0$. Yes. You don't need an angle for that, only the sign.

**Example 5.** Sides 3, 4, 8: $\cos\gamma = \frac{25 - 64}{24} < -1$. There's no such triangle. $3 + 4 < 8$.

## Heron's formula

With $s = \frac{a + b + c}{2}$:

$$
A = \sqrt{s(s - a)(s - b)(s - c)}
$$

**Example 6.** 13, 14, 15: $s = 21$: $\sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.

**Why?** $A = \frac 12ab\sin\gamma$, so $16A^2 = 4a^2b^2(1 - \cos^2\gamma) = (2ab)^2 - (a^2 + b^2 - c^2)^2$. That's a difference of two squares:

$$
= \left[(a + b)^2 - c^2\right]\left[c^2 - (a - b)^2\right] = (a + b + c)(a + b - c)(c + a - b)(c - a + b)
$$

Each of these parentheses is $2s$, $2(s - c)$, $2(s - b)$ or $2(s - a)$. So $A^2 = s(s - a)(s - b)(s - c)$. Three times in a row, the same identity does the work.

![A four-sided field cut by a diagonal into two triangles. Only lengths are marked, no angles.](/figures/heronfield.svg)

**Example 7.** A field with four sides, 40, 50, 60 and 70 m, and a diagonal of 80 m that cuts it into 40, 50, 80 and 60, 70, 80. $s_1 = 85$: $\sqrt{85 \cdot 45 \cdot 35 \cdot 5} = 818$. $s_2 = 105$: $\sqrt{105 \cdot 45 \cdot 35 \cdot 25} = 2033$. Together, 2,851 m². With a tape measure, and without one single angle.

Without the diagonal, it wouldn't work. Four sides alone don't fix a shape: you can push a picture frame over.

**Example 8.** The altitude on the side 14 in 13, 14, 15: $h = \frac{2 \cdot 84}{14} = 12$. And the radius of the inner circle: $r = \frac As = 4$.

## More than triangles

**Example 9.** The diagonals of a parallelogram with the sides 6 and 10 and the angle 70°. The short one: $36 + 100 - 120\cos 70° = 94.96$, 9.74. The long one is opposite 110°: $136 + 41.04 = 177.04$, 13.31. And $94.96 + 177.04 = 272 = 2(36 + 100)$. That's always true: the squares of the diagonals add up to the squares of all four sides.

**Example 10.** Clock hands of 12 cm and 8 cm. How far apart are their tips at 4 o'clock? 120°: $\sqrt{144 + 64 + 96} = 17.4$ cm.

**Example 11.** Two forces, 30 N and 40 N, at 50° to each other. They're added tip to tail, so in the triangle, the angle's $180° - 50° = 130°$: $F^2 = 900 + 1600 - 2400\cos 130° = 4042.7$: 63.6 N. In physics, the formula is often written with a plus for this reason.

**Example 12.** In a regular pentagon with the side 6, the angle at each corner is 108°. A diagonal: $d^2 = 72 - 72\cos 108° = 94.2$, $d = 9.71$. And $\frac{9.71}{6} = 1.618$, the golden ratio. It wasn't invited, but it always comes when there's a pentagon.

## Your turn

**What does the cosine rule turn into for $\gamma = 90°$?** Pythagoras' theorem.

**You know all three sides. How do you find an angle?** $\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}$.

**How can you tell without an angle whether a triangle is obtuse?** If $a^2 + b^2 - c^2 < 0$ for the longest side $c$.

**What's $s$ in Heron's formula?** Half of the perimeter.

**What is the area of the triangle 5, 5, 6?** $s = 8$: $\sqrt{8 \cdot 3 \cdot 3 \cdot 2} = 12$.

## What to take away

c² = a² + b² − 2ab cos γ is Pythagoras with a correction for the angle. Use it for two sides with the angle between them or for three sides, and take Heron for the area.
