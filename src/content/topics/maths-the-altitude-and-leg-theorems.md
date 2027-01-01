---
title: "The Altitude and Leg Theorems"
level: 3
subject: maths
unit: "F"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Drop one line in a right triangle and you get three similar triangles for the price of one. Two short formulas come out, and so does Pythagoras."
---
You want to know how high a tree is, but all you have is a stiff piece of cardboard with a right angle. Hold the corner at your eye. Look along one edge, and walk until you see the foot of the tree. Look along the other, and you see the top, at the same time. Now measure how far you are from the tree, and how high your eye is. Two numbers, and the tree's height is yours. No angle, no shadow, no climbing.

## One line makes three triangles

Take a right triangle and draw the altitude $h$ onto the hypotenuse $c$. It cuts the hypotenuse into two pieces, $p$ (next to $a$) and $q$ (next to $b$).

![A right triangle with its hypotenuse at the bottom. The altitude h from the right angle cuts the hypotenuse into the pieces p and q. The two small triangles have the same angles as the big one.](/figures/altitudetri.svg)

The left small triangle has a right angle, and it shares one angle with the big one. So it's similar to the big one. The same is true for the right one. So **all three are similar** to each other. And where there are similar triangles, there are equal ratios.

**Altitude theorem**: compare the two small ones. $\frac hp = \frac qh$, so

$$
h^2 = p \cdot q
$$

**Leg theorem**: compare each small one with the big one. $\frac ap = \frac ca$, so

$$
a^2 = c \cdot p \qquad b^2 = c \cdot q
$$

**Example 1.** $p = 4$, $q = 9$. $h = \sqrt{36} = 6$. $c = 13$, $a = \sqrt{13 \cdot 4} = 7.21$, $b = \sqrt{13 \cdot 9} = 10.82$.

Now add the two leg theorems: $a^2 + b^2 = cp + cq = c(p + q) = c^2$. There's Pythagoras! That may well be his shortest proof.

**Example 2.** The tree. Your eye's 1.6 m high, and you're standing 4 m from the trunk. The right angle's at your eye, and the trunk's the hypotenuse. The 4 m are its altitude, and the 1.6 m are one piece. $4^2 = 1.6 \cdot q$, $q = 10$. So the tree's 11.6 m high.

![A person looks along two edges of a square corner at the foot and the top of a tree. The distance to the tree is 4 meters, the eye is 1.6 meters high, and the part of the tree above eye level is q.](/figures/treesquare.svg)

## Which one do I need?

| You have | You want | Use |
| --- | --- | --- |
| both pieces | the altitude | $h^2 = pq$ |
| the hypotenuse and a piece | a leg | $a^2 = cp$ |
| both legs | everything | Pythagoras, then $p = \frac{a^2}{c}$ |
| both legs and $c$ | the altitude | $h = \frac{ab}{c}$ |

The last line comes from the area. It's $\frac{ab}{2}$, but also $\frac{ch}{2}$.

**Example 3.** $a = 6$, $b = 8$. $c = 10$, $p = 3.6$, $q = 6.4$, $h = 4.8$. Check: $3.6 \cdot 6.4 = 23.04 = 4.8^2$.

**Example 4.** $h = 12$ and $p = 5$. $q = \frac{144}{5} = 28.8$, $c = 33.8$, $a = 13$. You can get $a$ from Pythagoras in the small triangle, too: $5^2 + 12^2 = 13^2$.

**Example 5.** The leg is $a = 15$, and the **other** piece is $q = 16$. Then $a^2 = c \cdot p = (p + 16) \cdot p$: $p^2 + 16p - 225 = 0$, $p = 9$ (or $-25$). $c = 25$, $b = 20$, $h = 12$. When the piece and the leg don't belong together, you get a quadratic equation.

## Roots with a compass

**Example 6.** How do you draw a line that's exactly $\sqrt{7}$ cm long? Put 7 cm and 1 cm next to each other. Draw a half circle over all 8 cm. At the place where they meet, go straight up to the circle. This height's $h = \sqrt{7 \cdot 1}$. Every triangle in a half circle has a right angle, and that's why it works.

![A half circle over a line made of two pieces p and q. The vertical line from the point where they meet up to the circle has the length root of p times q.](/figures/halfcirclemean.svg)

**Example 7.** In the same way, you can turn a rectangle of 9 by 4 into a square with the same area: $h^2 = 9 \cdot 4$, so its side's 6. The number $\sqrt{pq}$ is called the **geometric mean** of $p$ and $q$. It's never bigger than the normal mean. You can see it in the half circle: the height can't be larger than the radius, which is $\frac{p + q}{2}$.

**Example 8.** What if the two pieces are equal? Then $h^2 = p^2$, so $h = p$. The altitude's exactly half of the hypotenuse, and the triangle's half a square. In every other right triangle, the altitude is shorter than half of the hypotenuse.

**Example 9.** A roof has a right angle at the top. Its two sides are 6 m and 8 m long, so the house is 10 m wide. At 2 m from the left wall (the side with the 6 m), a post goes up to the roof. How high is it? You can't use the altitude theorem here, because the post isn't the altitude. But the small triangle it makes is similar to the big one: $\frac{x}{2} = \frac{8}{6}$, so $x = 2.67$ m. So before you use one of these formulas, ask: does the line really go to the right angle?

If you ever forget the three formulas, don't panic. Draw the big triangle and the two small ones next to each other, all lying in the same way, with the right angle at the same place. Then write the three sides of each into a little table: short leg, long leg, hypotenuse. For the small one on the left, that's $p, h, a$. For the one on the right, $h, q, b$. And for the big one, $a, b, c$. Any two rows have the same ratios, and every formula in this lesson is somewhere in that table.

## Your turn

**What does the altitude theorem say?** $h^2 = p \cdot q$: the altitude squared is the product of the two pieces.

**$c = 20$, $p = 5$. What's $a$?** $\sqrt{20 \cdot 5} = 10$.

**Which piece belongs to the leg $b$?** $q$, the one that touches it.

**Does it work in every triangle?** No, only in one with a right angle, and the altitude has to go to the hypotenuse.

**The legs are 3 and 4. How long's the altitude onto the hypotenuse?** $\frac{3 \cdot 4}{5} = 2.4$.

## What to take away

The altitude onto the hypotenuse makes three similar triangles. So h² = p·q, a² = c·p, b² = c·q, and a² + b² = c² comes along for free.
