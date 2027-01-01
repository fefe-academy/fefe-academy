---
title: "Exact Values for 30°, 45° and 60°"
level: 3
subject: maths
unit: "F"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "For three famous angles, sine, cosine and tangent are exact numbers with a root. They come from half a square and half a triangle, so you never have to memorize them."
---
Your calculator says $\sin 60° = 0.8660254038$. It's lying a little. The real value has no end, and its name's $\frac{\sqrt 3}{2}$. There are only a few angles with such nice names. You meet them everywhere, in roofs, tiles, crystals and honeycombs. And you can find all of their values with two drawings that take ten seconds.

## Half of a square

Cut a square with side 1 along its diagonal. You get a right triangle with two angles of 45°. The diagonal's $\sqrt 2$.

![A square with side 1 cut along its diagonal of length root 2. The angles of the half are 45, 45 and 90 degrees.](/figures/halfsquaretri.svg)

$$
\sin 45° = \cos 45° = \frac{1}{\sqrt 2} = \frac{\sqrt 2}{2} \qquad \tan 45° = 1
$$

## Half of an equilateral triangle

Take an equilateral triangle with side 2 and cut it down the middle. Each half has angles of 30°, 60° and 90°. Its short leg's 1, its hypotenuse is 2, and the height's $\sqrt{2^2 - 1^2} = \sqrt 3$.

![An equilateral triangle with side 2 cut down the middle. The half has sides 1, root 3 and 2, and angles of 30, 60 and 90 degrees.](/figures/halfequi.svg)

Now look from the 60° corner, then from the 30° corner:

| | 30° | 45° | 60° |
| --- | --- | --- | --- |
| sin | $\frac 12$ | $\frac{\sqrt 2}{2}$ | $\frac{\sqrt 3}{2}$ |
| cos | $\frac{\sqrt 3}{2}$ | $\frac{\sqrt 2}{2}$ | $\frac 12$ |
| tan | $\frac{\sqrt 3}{3}$ | 1 | $\sqrt 3$ |

There's a way to remember it. The sines are $\frac{\sqrt 1}{2}, \frac{\sqrt 2}{2}, \frac{\sqrt 3}{2}$. And if you want, $\frac{\sqrt 0}{2}$ for 0° and $\frac{\sqrt 4}{2}$ for 90°. The cosines are the same numbers from back to front. Why? Because one angle's sine is the other one's cosine: $\sin 30° = \cos 60°$. What's opposite for one of them is adjacent for the other.

**Example 1.** Which is bigger, $\sin 60°$ or $2 \cdot \sin 30°$? $0.866$ against 1. So if you double the angle, the sine does **not** double.

## Work with exact values

**Example 2.** $\sin^2 60° + \cos^2 60° = \frac 34 + \frac 14 = 1$. And $\frac{\sin 60°}{\cos 60°} = \sqrt 3 = \tan 60°$. It all fits together.

**Example 3.** Simplify $4\sin 45° \cdot \cos 30° - \tan 60° \cdot \sqrt 2$: $4 \cdot \frac{\sqrt 2}{2} \cdot \frac{\sqrt 3}{2} - \sqrt 6 = \sqrt 6 - \sqrt 6 = 0$. A calculator might show $0.0000000001$ instead. So exact values are also more honest.

**Example 4.** In degrees or in radians, they're the same numbers: $\sin \frac{\pi}{6} = \frac 12$, $\cos \frac{\pi}{4} = \frac{\sqrt 2}{2}$, $\tan \frac{\pi}{3} = \sqrt 3$.

## Using the shape directly

If you know the two triangles, you often don't need sine and cosine at all. Just scale them.

- 45° triangle: $1 : 1 : \sqrt 2$
- 30° and 60° triangle: $1 : \sqrt 3 : 2$

**Example 5.** A ladder of 6 m stands at 60° to the ground. The distance from the wall's half of it, 3 m. The height's $3\sqrt 3 = 5.20$ m.

**Example 6.** A roof has a slope of 30°, and the house is 10 m wide. So half the width's 5 m, and it belongs to the $\sqrt 3$. The height is $\frac{5}{\sqrt 3} = \frac{5\sqrt 3}{3} = 2.89$ m, and the rafters are twice that, 5.77 m.

**Example 7.** A hexagonal nut is 16 mm from edge to edge. How far is it from corner to corner? It consists of six equilateral triangles with side $s$. The distance between the edges is twice their height: $s\sqrt 3 = 16$, $s = 9.24$. From corner to corner, it's $2s = 18.5$ mm. That's the space the wrench needs.

## A few more, for free

**Example 8.** With a little trick, you can find the values for 15°. Put a 30° and a 45° triangle together. Or calculate from the area. The result's $\sin 15° = \frac{\sqrt 6 - \sqrt 2}{4}$. It's still exact, but not so pretty any more.

**Example 9.** Go backward. In a right triangle, one leg's 7 and the hypotenuse is 14. You see $\frac{7}{14} = \frac 12$, and you know at once that it's 30°. If the two legs are 5 and $5\sqrt 3$, the tangent's $\sqrt 3$, so the angle's 60°. So learn to recognize 0.5, 0.707, 0.866, 0.577 and 1.73. They're like the faces of old friends.

**Example 10.** An equilateral triangle with side $a$ has the height $\frac{a\sqrt 3}{2}$ and the area $\frac{a^2\sqrt 3}{4}$. With $a = 2$, that's $\sqrt 3$ both times. It's one of the few formulas that are really worth knowing by heart, because hexagons, tetrahedra and honeycombs are all made of such triangles, and because you can always check it with your little sketch.

## Your turn

**What's $\cos 60°$?** $\frac 12$.

**Where does the $\sqrt 3$ come from?** It's the height of an equilateral triangle with side 2.

**What's $\tan 45°$, and why?** 1, because in half a square, both legs are equal.

**Which angle has the sine 0.707?** 45°.

**The short leg of a 30°-60° triangle is 4. What are the other two sides?** $4\sqrt 3$ and 8.

## What to take away

Half a square gives you 45°, and half an equilateral triangle gives you 30° and 60°. Draw them, and read off every value exactly.
