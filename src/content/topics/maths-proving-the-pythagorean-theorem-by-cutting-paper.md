---
title: "Proving the Pythagorean Theorem by Cutting Paper"
level: 1
subject: maths
unit: "P"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Everyone can say that a squared plus b squared is c squared. Few can say why. With four paper triangles on a table, you can see it in half a minute, and you'll never doubt it again."
---
Draw a right triangle with legs of 3 cm and 4 cm, and measure the longest side. It's 5 cm. And $3^2 + 4^2 = 5^2$. Is that a proof? No. It's one triangle. Maybe the next one doesn't do it. Maybe it's off by a tenth of a millimeter, and your ruler can't show it. If you want to be sure for **all** right triangles, those that are as big as a country and those that nobody has drawn yet, measuring isn't enough. You have to understand why it can't be any other way. And for that, all you need is paper and scissors.

## What does the theorem say?

In a right triangle, the two sides at the right angle are the **legs**, $a$ and $b$. The side across from it is the **hypotenuse**, $c$.

$$
 a^2 + b^2 = c^2 
$$

Read it with areas. $a^2$ is a real square, with the side $a$. So: if you draw a square on each of the three sides, the two small ones together are exactly as big as the large one.

**Example 1.** With legs of 3 and 4: 9 little squares and 16 little squares make 25.

## How do you prove it with paper?

Cut out **four** equal right triangles. Any shape is fine, as long as they have a right angle. Then draw a large square with the side $a + b$. Now lay the triangles into it in two different ways.

![Two equal large squares with the side a plus b. In the left one, four equal triangles lie in the corners and leave a tilted square with the side c. In the right one, the same four triangles lie as two rectangles and leave two squares with the sides a and b.](/figures/pythproof.svg)

**First way:** put one triangle in each corner. In the middle, an empty space is left. It's a tilted square, and its side is $c$. So the empty space is $c^2$.

**Second way:** push the triangles together in pairs, so that they make two rectangles. Now two empty squares are left, one with the side $a$ and one with the side $b$. So the empty space is $a^2 + b^2$.

The frame is the same. The four triangles are the same. You've only pushed them around. So the empty space must be the same, too:

$$
 c^2 = a^2 + b^2 
$$

That's all. It doesn't matter how long $a$ and $b$ are. We never said.

## Is that really a square in the middle?

A good question, and you should always ask it. All four sides of the empty space are $c$, that's clear. But a rhombus has four equal sides, too. So look at the angle. Along the edge of the large square, there are three angles next to each other: one acute angle of a triangle, the angle of the empty space, and the **other** acute angle of the next triangle. Together they make 180°. The two acute angles of a right triangle make 90°. So 90° are left for the empty space. It's a square.

**Example 2.** The triangle has an acute angle of 37°. The other one is 53°. In the middle: $180 - 37 - 53 = 90$ degrees.

## Can you also prove it with letters?

Yes, from the first picture. Calculate the area of the large square in two ways. From the outside: $(a + b)^2$. From the inside: four triangles and the tilted square, $4 \cdot \frac{ab}{2} + c^2$. So

$$
 (a + b)^2 = 2ab + c^2 
$$

On the left, $(a + b)^2 = a^2 + 2ab + b^2$. Take $2ab$ away from both sides, and $a^2 + b^2 = c^2$ is left.

**Example 3.** Check it with $a = 5$ and $b = 12$. Large square: $17^2 = 289$. Four triangles: $4 \times 30 = 120$. So $c^2 = 169$, and $c = 13$.

## Does it work the other way around?

If the sides of a triangle fulfill $a^2 + b^2 = c^2$, does it then have a right angle? Yes. That's the **converse**, and it's the one that builders use. And if it isn't equal, it tells you something as well:

| Compare | The triangle is |
| --- | --- |
| $a^2 + b^2 = c^2$ | right |
| $a^2 + b^2 > c^2$ | acute |
| $a^2 + b^2 < c^2$ | obtuse |

Here $c$ is always the longest side.

**Example 4.** Sides 6, 7 and 9: $36 + 49 = 85 > 81$. Acute, but only just. Sides 5, 8 and 10: $25 + 64 = 89 < 100$. Obtuse. Sides 8, 15 and 17: $64 + 225 = 289 = 17^2$. Right.

**Example 5.** Think of two sticks joined with a hinge. At 90°, the theorem holds exactly. Open the hinge, and the distance between the tips grows, so $c^2$ becomes too big. Close it, and $c^2$ becomes too small. Only at the right angle do both sides balance.

## Whose theorem is it?

Pythagoras lived around 500 BCE, and we don't have a single line from his hand. The theorem itself was known long before. On a Babylonian clay tablet that's about 3,700 years old, somebody wrote down the diagonal of a square, correct to five decimals. In India and in China it was known very early as well. But a *proof* is something else than a good recipe. Since then, people have collected more than 350 different proofs. One is by a president of the United States, James Garfield, who found it in 1876, while he was still in Congress.

**Example 6.** It works with other shapes, too. Put a half circle on each side instead of a square: $\frac{\pi a^2}{8} + \frac{\pi b^2}{8} = \frac{\pi c^2}{8}$. Or equilateral triangles. Or three elephants of the same shape, as long as they fit on the sides. Every area grows with the square of the length, so the two small ones always make up the large one.

## Your turn

**What is the hypotenuse?** The side across from the right angle. It's always the longest side of a right triangle.

**Why is measuring many triangles not a proof?** Because you can only measure some of them, and never exactly. A proof has to hold for all of them.

**In the paper proof, what's the same in both pictures?** The large square and the four triangles. So the empty space has to be the same as well.

**A triangle has sides of 4, 5 and 7. Is it right, acute or obtuse?** $16 + 25 = 41$ is less than 49, so it's obtuse.

**Why is the hole in the first picture a square and not just a rhombus?** Each of its angles is 180° minus the two acute angles of the triangle, which make 90° together. So it has right angles.

## What to take away

Four equal right triangles in the same frame leave the same empty space, no matter how you lay them: once it's c squared, once it's a squared plus b squared. So the theorem is true for every right triangle. Conversely, if the squares add up, the angle is right.
