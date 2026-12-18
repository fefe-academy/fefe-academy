---
title: "The Right Triangle and the Ratios That Come from It"
level: 3
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every right triangle gives you three ratios and one rule about squares. And with those you can find a hidden length, a hidden angle, and the reach of a shadow at noon."
---
And the last lesson introduced the three ratios and where they come from. And this one is about the craft of using them, because the mathematics of trigonometry is easy and the skill lies in knowing which ratio to reach for, which angle you have been handed, and what to do when the answer looks wrong.

And a right triangle is the workhorse of the subject, and not only in trigonometry. And it has one angle of exactly 90 degrees, and the side across from it is the hypotenuse, and the other two sides are called the legs. And there are two things you can do with it: you can find a missing side, or you can find a missing angle, and the two tasks need different ratios.

## Naming the sides so you never guess

And the first discipline is naming the sides **relative to the angle you are working with**, not relative to the picture. And the side opposite the angle of interest is the **opposite**, the side touching it and the right angle is the **adjacent**, and the hypotenuse is the hypotenuse. And the mnemonic that has survived four centuries is SOH-CAH-TOA:

And **S**ine is **O**pposite over **H**ypotenuse, and **C**osine is **A**djacent over **H**ypotenuse, and **T**angent is **O**pposite over **A**djacent.

And the reason this matters is that saying "opposite" without saying "opposite *to what*" gets a third of the answers wrong with no way to see why.

## The special angles

And there is a small collection of angles whose ratios you can write down exactly, and they are worth knowing by heart because they let you check any calculator answer. And they come from the isosceles right triangle with angles 45, 45 and 90 degrees, and the 30, 60, 90 triangle, whose sides are in the ratio 1, $\sqrt{3}$ and 2.

| Angle | Sine | Cosine | Tangent |
|---|---|---|---|
| 0 degrees | 0 | 1 | 0 |
| 30 degrees | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{3}}$ |
| 45 degrees | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | 1 |
| 60 degrees | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |
| 90 degrees | 1 | 0 | undefined |

And the tangent is undefined at 90 degrees because the opposite side would have to be infinitely long, and the sine and cosine are undefined nowhere.

### Worked calculation: using a special angle

And a right triangle has an angle of 30 degrees and a hypotenuse of 20 cm. And the side opposite the 30 degree angle is half the hypotenuse, because the 30, 60, 90 triangle has sides in the ratio 1, $\sqrt{3}$, 2 and the hypotenuse is the 2. And so the opposite side is 10 cm, and the adjacent side is $20 \times \frac{\sqrt{3}}{2} = 17.3$ cm.

And you can check that with the Pythagorean theorem: $10^2 + 17.3^2 = 399$, and $20^2 = 400$, and the small difference is rounding.

## Finding a missing side

And when you know the angle and one side and need another, the ratio tells you directly. And the pattern is the same for all three: write the ratio as a fraction, put in what you know, and solve for what you do not.

### Worked calculation: the height of a tower

And a tower casts a shadow 25 m long, and the sun sits 40 degrees above the horizon, and we want the height of the tower. And the shadow and the tower are perpendicular to the ground, so they and the line from the top of the tower to the tip of the shadow make a right triangle. And the angle of 40 degrees is at the tip of the shadow, the height is opposite, and the shadow is adjacent.

And so:

$$
\tan 40^\circ = \frac{\text{height}}{25 \text{ m}} \quad \Rightarrow \quad \text{height} = 25 \times \tan 40^\circ = 25 \times 0.839 = 21.0 \text{ m}
$$

And the arithmetic says 25 times 0.839, which is 20.98, and that rounds to 21 m. And the check is to imagine a person 21 m tall at the end of a 25 m shadow, which does look like a sun a little over 40 degrees up.

## Finding a missing angle

And when you know two sides and need the angle, the ratio has the unknown angle in the denominator of the fraction, so you invert it and then feed the result to the inverse function. And the word "inverse" here means "undo the function", not "take the reciprocal".

### Worked calculation: the angle of a ladder

And a ladder 5.0 m long leans against a wall with its foot 3.0 m out from the base of the wall. And we want the angle it makes with the ground. And the ladder is the hypotenuse at 5.0 m and the ground distance is the adjacent side at 3.0 m, so the cosine of the angle is the ratio of adjacent to hypotenuse:

$$
\cos\theta = \frac{3.0}{5.0} = 0.60 \quad \Rightarrow \quad \theta = \arccos(0.60) = 53.1 \text{ degrees}
$$

And notice what happened: we started with cosine as adjacent over hypotenuse and had both of those numbers, so we computed the ratio and then used the inverse cosine to get the angle back. And a student who instead reaches for the tangent will find themselves needing the height, which nobody has given them.

## The Pythagorean theorem joins in

And the three ratios answer questions about angles, and the Pythagorean theorem answers questions about lengths when the angle is 90 degrees. And the two are joined by the identity $\sin^2\theta + \cos^2\theta = 1$, which is the Pythagorean theorem divided through by the square of the hypotenuse.

And there is a beautiful consequence. And if you know the sine of an angle you can get the cosine without touching the calculator, by taking the square root of one minus the square of the sine. And if $\sin\theta = 0.6$, then $\cos\theta = \sqrt{1 - 0.36} = \sqrt{0.64} = 0.8$. And the triple 3, 4, 5 reappears, because 0.6 and 0.8 are the legs of that triangle with the hypotenuse scaled to 1.

## Where the craft shows: angles of elevation and depression

And a surveyor's problem is the standard test. And you stand 30 m from the base of a building and look up at the top of it, and the angle your line of sight makes with the horizontal is 35 degrees. And the building is 30 m away horizontally and the line of sight is the hypotenuse, so:

$$
\text{height} = 30 \times \tan 35^\circ = 30 \times 0.700 = 21.0 \text{ m}
$$

And the **angle of elevation** is the angle you look up at something, and the **angle of depression** is the angle you look down at something, and the two are equal when you are sighting from one flat surface to another at the same height, because the sight lines are parallel.

## Your turn

**A right triangle has an angle of 60 degrees and the side opposite it is 9 cm. What is the hypotenuse?** The opposite side is $\sqrt{3}$ when the hypotenuse is 2, so the hypotenuse is $9 \times 2/\sqrt{3} = 10.4$ cm.

**You know the hypotenuse is 25 m and the opposite side is 15 m. What is the tangent of the angle?** The tangent is opposite over adjacent, and the adjacent side is $\sqrt{25^2 - 15^2} = 20$ m, so the tangent is 15 over 20, which is 0.75.

**Why is it wrong to write "tan = opposite over hypotenuse"?** Because the tangent is defined as opposite over adjacent, and using the hypotenuse gives a different number that corresponds to no standard function.

**The sine of an angle is 0.8. What is the cosine?** It is $\sqrt{1 - 0.8^2} = \sqrt{1 - 0.64} = \sqrt{0.36} = 0.6$.

**A 10 m ladder makes an angle of 30 degrees with the ground. How high up the wall does it reach?** The height is $10\sin 30^\circ = 5.0$ m, and the foot of the ladder is $10\cos 30^\circ = 8.7$ m from the wall.

## What to take away

A right triangle has three sides and one special angle, and the three trigonometric ratios are the three ways of dividing them. And the whole craft is in naming the sides against the angle you are actually using. And the special angles come out of the 45-45-90 and 30-60-90 triangles, and the Pythagorean theorem ties the two main ratios together so that one can always be recovered from the other.
