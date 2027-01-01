---
title: "The Sine Rule and the Circle Around a Triangle"
level: 4
subject: maths
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "In every triangle, each side divided by the sine of its opposite angle gives the same number. Find out which number that is, and when there are two triangles."
---
Three holes in an old wall, and the archaeologist is sure: here was once a round window, and these three are on its edge. How big was it? She measures the distance between two of the holes, 1.40 m, and the angle under which you see them from the third, 52°. With these two numbers, she's done. A single division, and the whole window's there again, 1.78 m across. The division is the sine rule.

## The rule

$$
\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R
$$

$R$ is the radius of the circle through the three corners. 

**Why are they equal?** Draw the altitude $h_c$. In the two right triangles, $h_c = b\sin\alpha$ and $h_c = a\sin\beta$. So $b\sin\alpha = a\sin\beta$. Done.

**And why $2R$?** Draw the diameter from $B$ to $D$. The angle at $C$ in the triangle $BCD$ is 90°, and the angle at $D$ is the same as at $A$, since both look at the same chord. So $\sin\alpha = \frac{a}{2R}$.

![A triangle in its circle. From B, a diameter leads to D. The angles at A and at D look at the same side a, so they are equal, and the triangle BCD has a right angle at C.](/figures/circumsine.svg)

## When you know two angles

**Example 1.** $a = 8$, $\alpha = 40°$, $\beta = 65°$. $\gamma = 75°$. $b = \frac{8\sin 65°}{\sin 40°} = 11.28$. $c = \frac{8\sin 75°}{\sin 40°} = 12.02$.

Quick check: the longest side has to be opposite the largest angle. 12.02 and 75°. Right.

**Example 2.** $c = 100$ m, $\alpha = 62°$, $\beta = 71°$: a tree on the far side of a river, seen from two places on the near side. $\gamma = 47°$, and $b = \frac{100\sin 71°}{\sin 47°} = 129.3$ m to the tree.

**Example 3.** The circle: $a = 7$, $\alpha = 30°$: $2R = 14$, $R = 7$. If $\alpha = 90°$, then $2R = a$: the hypotenuse is a diameter. Thales says hello.

## Two sides and an angle that isn't between them

Here it gets interesting, because $\sin\beta = 0.8$ has two solutions: 53.1° and 126.9°.

**Example 4.** $a = 6$, $b = 7$, $\alpha = 50°$. $\sin\beta = \frac{7\sin 50°}{6} = 0.8937$. $\beta_1 = 63.3°$ and $\beta_2 = 116.7°$.
- $\gamma_1 = 66.7°$, $c_1 = \frac{6\sin 66.7°}{\sin 50°} = 7.19$.
- $\gamma_2 = 13.3°$, $c_2 = 1.80$.

Two triangles, and both of them are right!

![Side b is fixed at angle α to the base. Side a hangs from its upper end like a door that swings and can touch the base at two places.](/figures/ambigtri.svg)

**Example 5.** $a = 4$, $b = 7$, $\alpha = 50°$: $\sin\beta = 1.34$. That doesn't exist. Side $a$ is too short to reach the base.

**Example 6.** $a = 9$, $b = 7$, $\alpha = 50°$: $\sin\beta = 0.5958$: $\beta = 36.6°$ or 143.4°. But $143.4° + 50° > 180°$. So only one. Since $a > b$, $\alpha$ has to be larger than $\beta$, and you could've known it at once.

| $a$ compared with $h = b\sin\alpha$ and $b$ | Triangles |
| --- | --- |
| $a < h$ | 0 |
| $a = h$ | 1, with a right angle |
| $h < a < b$ | **2** |
| $a \ge b$ | 1 |

(This holds for an acute $\alpha$.)

## Area and circle

**Example 7.** $A = \frac 12ab\sin\gamma$. And with $\sin\gamma = \frac{c}{2R}$: $A = \frac{abc}{4R}$. So for the triangle 13, 14, 15 with the area 84: $R = \frac{2730}{336} = 8.125$.

**Example 8.** The ratio of the sides is the ratio of the **sines**, not of the angles. With 30°, 60°, 90°, the sides are as $1 : \sqrt 3 : 2$, and not as $1 : 2 : 3$.

**Example 9.** From a ship, you see a lighthouse at 32° from your course. After 5 km, at 58°. How far is it now? In the triangle, the angle at the lighthouse is $58° - 32° = 26°$. $d = \frac{5\sin 32°}{\sin 26°} = 6.04$ km.

## How to avoid the trap

When you've calculated an angle $\beta$ from its sine, do two things, always in this order. First, write down the second candidate, $180° - \beta$, even if you think that it can't be right. Second, add the known angle to each of them. If the sum is under 180°, there's a triangle. If it isn't, cross it out. It takes ten seconds, and it's more reliable than any table.

**Example 10.** $b = 12$, $c = 9$, $\gamma = 40°$. $\sin\beta = \frac{12\sin 40°}{9} = 0.857$: 59.0° or 121.0°. $59 + 40 = 99$: good. $121 + 40 = 161$: good, too. Two triangles, with $\alpha = 81°$ and $\alpha = 19°$.

**Example 11.** In the story at the beginning, the three holes were on a circle, and the chord of 1.40 m was seen at 52°. It doesn't matter which point on the big arc you take as the third one, because the angle's the same from everywhere. And seen from the small arc, it would be $180° - 52° = 128°$. The sine of both is the same, 0.788, so the diameter comes out the same as well. The rule doesn't care on which side you're standing.

**Example 12.** The sides of a triangle are $a = 2R\sin\alpha$ and so on. So its area can be written with angles only: $A = \frac{abc}{4R} = 2R^2\sin\alpha\sin\beta\sin\gamma$. For an equilateral one with $R = 1$: $2 \cdot \left(\frac{\sqrt 3}{2}\right)^3 = 1.30$. No other triangle in this circle has a larger area.

## Your turn

**When can you use the sine rule at once?** When you know a side together with its opposite angle, and one more piece.

**What is $\frac{a}{\sin\alpha}$ geometrically?** The diameter of the circle around the triangle.

**Why can there be two triangles?** Because $\beta$ and $180° - \beta$ have the same sine.

**$a = 10$, $b = 6$, $\alpha = 70°$. How many triangles are there?** One, because $a > b$.

**What's opposite the largest angle?** The longest side.

## What to take away

Side over sine of the opposite angle is always the same: the diameter of the circle around the triangle. If you look for an angle with it, check whether the second one, 180° minus the first, fits as well.
