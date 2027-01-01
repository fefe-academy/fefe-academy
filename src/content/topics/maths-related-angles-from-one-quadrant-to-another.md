---
title: "Related Angles: From One Quadrant to Another"
level: 3
subject: maths
unit: "F"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The calculator gives you one angle, but the unit circle always has a second one. Mirror the acute angle to the other quadrants, and you know all the values."
---
What's the sine of 150°? There's no right triangle with such an angle. But draw 150° and 30° into the same circle, and you'll see that they're twins. One's the mirror image of the other, and both points are equally high. So $\sin 150° = \sin 30° = \frac 12$. If you know the first quarter of the circle, you know the whole of it.

## Every angle has an acute relative

In the unit circle, the cosine's the $x$ of the point and the sine's the $y$. Mirroring a point changes only signs.

![The unit circle with four points, one in each quadrant, forming a rectangle. Their angles are alpha, 180 minus alpha, 180 plus alpha and 360 minus alpha.](/figures/fourtwins.svg)

| Angle | sin | cos | tan |
| --- | --- | --- | --- |
| $180° - \alpha$ | $\sin\alpha$ | $-\cos\alpha$ | $-\tan\alpha$ |
| $180° + \alpha$ | $-\sin\alpha$ | $-\cos\alpha$ | $\tan\alpha$ |
| $360° - \alpha$ (or $-\alpha$) | $-\sin\alpha$ | $\cos\alpha$ | $-\tan\alpha$ |
| $90° - \alpha$ | $\cos\alpha$ | $\sin\alpha$ | $\frac{1}{\tan\alpha}$ |

You don't need to memorize the table. Make a little sketch: how high is the point, and is it on the left or on the right?

## Two questions for every angle

1. **Which acute angle is the relative?** It's the distance to the x-axis, to 180° or 360°.
2. **Which sign?** That's decided by the quadrant.

**Example 1.** $\cos 120°$: the distance to 180° is 60°. Second quadrant, on the left, so negative: $-\cos 60° = -\frac 12$.

**Example 2.** $\sin 225°$: $225° - 180° = 45°$. Third quadrant, below: $-\frac{\sqrt 2}{2}$. And $\tan 225° = +1$, because minus divided by minus is plus.

**Example 3.** $\sin 330°$: $360° - 330° = 30°$, fourth quadrant, below: $-\frac 12$. $\cos 330° = +\frac{\sqrt 3}{2}$.

**Example 4.** More than a full turn? Take away 360° until you're back in the first round. $\sin 780° = \sin(780° - 720°) = \sin 60° = \frac{\sqrt 3}{2}$. And $\cos(-45°) = \cos 45°$, since the two points lie one above the other.

**Example 5.** Just from $\sin 20° = 0.342$ and $\cos 20° = 0.940$, you get: $\sin 160° = 0.342$, $\cos 200° = -0.940$, $\sin 340° = -0.342$, and $\cos 70° = 0.342$. One pair of numbers, and eight angles for free.

## Going backward: two angles

This is where it gets important. You type $\sin^{-1} 0.5$, and the calculator says 30°. But 150° has the same sine! The calculator always shows only one. You have to find the other one yourself.

![The unit circle with a horizontal line at height one half. It cuts the circle at 30 and at 150 degrees.](/figures/twoheights.svg)

- same **sine**: $\alpha$ and $180° - \alpha$
- same **cosine**: $\alpha$ and $360° - \alpha$
- same **tangent**: $\alpha$ and $\alpha + 180°$

**Example 6.** $\cos\alpha = -0.3$. Calculator: 107.5°. The other one: $360° - 107.5° = 252.5°$.

**Example 7.** $\sin\alpha = -0.7$. Calculator: $-44.4°$. That's the same as 315.6°. The twin: $180° - (-44.4°) = 224.4°$. Both points are below the axis, as they should be.

**Example 8.** $\tan\alpha = 2$: 63.4° and 243.4°. The two points are opposite each other, on the same line through the center.

In a triangle, both solutions of a sine might be possible, since an angle of 150° can be in a triangle. With a cosine, there's only one between 0° and 180°. So if you can choose, take the cosine rule to find an angle, and you won't have any doubts.

## Supplementary and complementary

**Example 9.** In a triangle, $\alpha + \beta + \gamma = 180°$. So $\sin(\alpha + \beta) = \sin(180° - \gamma) = \sin\gamma$, and $\cos(\alpha + \beta) = -\cos\gamma$. Without calculating anything, you've got two formulas that are true in every triangle.

**Example 10.** Simplify: $\sin(180° - x) + \sin(180° + x) + \cos(-x) = \sin x - \sin x + \cos x = \cos x$.

**Example 11.** Where do you need that? A slope that goes **down** has an angle, too. A line with the slope $-1$ makes an angle of 135° with the x-axis, because $\tan 135° = -1$. The calculator gives you $-45°$ instead. Both describe the same line, since for a line, the tangent comes back after 180°.

**Example 12.** In which quadrant is $\alpha$ if $\sin\alpha > 0$ and $\tan\alpha < 0$? The sine's positive above the axis, so it's the first or the second. In the first, the tangent's positive. So it has to be the second. There's a sentence to remember who's positive where, going round from the first quadrant: **A**ll, **S**ine, **T**angent, **C**osine. But the sketch is faster, and it never lets you down. Just draw a small circle, put the point somewhere in the right quarter, and look: is it up or down, is it left or right? After a week, you'll see the circle in your head, and then you won't even have to draw it.

## Your turn

**What's $\sin 135°$?** The same as $\sin 45°$: $\frac{\sqrt 2}{2}$.

**In which quadrant are sine and cosine both negative?** In the third, between 180° and 270°.

**Which other angle has the same cosine as 50°?** 310°, or $-50°$.

**$\sin\alpha = 0.8$. The calculator says 53.1°. What else could it be?** $180° - 53.1° = 126.9°$.

**What's $\cos 540°$?** $\cos 180° = -1$.

## What to take away

Find the acute relative by its distance from the x-axis, and the sign from the quadrant. Going backward, there are always two angles in one turn.
