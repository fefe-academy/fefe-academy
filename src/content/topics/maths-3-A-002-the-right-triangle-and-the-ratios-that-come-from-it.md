---
title: "The Right Triangle and the Ratios That Come from It"
level: 3
subject: maths
unit: "F"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Every right triangle gives you three ratios and one rule about squares. With those you can find a hidden length, a hidden angle, and the height of a tower from its shadow."
---
How do you use the sine, the cosine and the tangent well? The
calculations are easy, and the skill lies in choosing the right ratio.
You name the sides from the angle you are working with, you pick the
ratio that contains the side you know and the side you want, and you
solve for the one that is missing.

A right triangle has one angle of exactly 90 degrees. The side across
from it is the hypotenuse, and the other two sides are called the legs.
There are two things you can find in it: a missing side, for which you
use a ratio directly, or a missing angle, for which you use the inverse
of one.

## How do you name the sides without guessing?

Name the sides **from the angle you are working with**, whichever way
the triangle is drawn. The side across from that angle is the
**opposite**, the side between it and the right angle is the
**adjacent**, and the longest side is the hypotenuse. A common way to
remember the three ratios is the word SOH-CAH-TOA:

**S**ine is **O**pposite over **H**ypotenuse, **C**osine is **A**djacent
over **H**ypotenuse, and **T**angent is **O**pposite over **A**djacent.

The angle matters because the two legs trade names when you move to the
other acute angle. The side that was opposite the first angle is
adjacent to the second.

## What are the special angles and their ratios?

A few angles have ratios that you can write down exactly, and they are
worth knowing by heart, because they let you judge whether a calculator
answer is reasonable. They come from two triangles: the one with angles
of 45, 45 and 90 degrees, which has two equal legs, and the one with
angles of 30, 60 and 90 degrees, whose sides are in the ratio 1,
$\sqrt{3}$ and 2.

| Angle | Sine | Cosine | Tangent |
|---|---|---|---|
| 0 degrees | 0 | 1 | 0 |
| 30 degrees | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{3}}$ |
| 45 degrees | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | 1 |
| 60 degrees | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |
| 90 degrees | 1 | 0 | undefined |

The tangent has no value at 90 degrees, because it is the sine divided
by the cosine, and the cosine of 90 degrees is zero. The sine and the
cosine have a value at every angle.

### How do you use a special angle?

A right triangle has an angle of 30 degrees and a hypotenuse of 20 cm.
In a 30, 60, 90 triangle the side opposite the 30 degree angle is half
the hypotenuse, so here it is 10 cm. The adjacent side is
$20 \times \frac{\sqrt{3}}{2} = 17.3$ cm.

You can check that with the Pythagorean theorem. $10^2 + 17.3^2$ is
about 399 and $20^2$ is 400, and the small difference comes from
rounding.

## How do you find a missing side?

When you know the angle and one side and need another, the ratio gives
it to you directly. Write the ratio as a fraction, put in what you know,
and solve for what you do not.

### How do you calculate the height of a tower?

A tower casts a shadow 25 m long, and the sun is 40 degrees above the
horizon. How tall is the tower? The tower stands at right angles to the
ground and its shadow lies along the ground, so the tower, the shadow
and the line from the top of the tower to the tip of the shadow make a
right triangle. The angle of 40 degrees is at the tip of the shadow, the
height is opposite it, and the shadow is adjacent.

$$
\tan 40^\circ = \frac{\text{height}}{25 \text{ m}} \quad \Rightarrow \quad \text{height} = 25 \times \tan 40^\circ = 25 \times 0.839 = 21.0 \text{ m}
$$

You can check it without a calculator. If the sun were at 45 degrees,
the tower would be exactly as tall as its shadow is long. At 40 degrees
it should be a little shorter than that, and 21 m is a little less than
25 m.

## How do you find a missing angle?

When you know two sides and need the angle, you divide the two sides to
get the ratio, and then you use an inverse function to turn the ratio
back into an angle. The word "inverse" here means "undo the function".
It does not mean "take the reciprocal".

### How do you calculate the angle of a ladder?

A ladder 5.0 m long leans against a wall with its foot 3.0 m from the
base of the wall. What angle does it make with the ground? The ladder is
the hypotenuse at 5.0 m, and the distance along the ground is the
adjacent side at 3.0 m, so the cosine of the angle is the adjacent side
divided by the hypotenuse:

$$
\cos\theta = \frac{3.0}{5.0} = 0.60 \quad \Rightarrow \quad \theta = \cos^{-1}(0.60) = 53.1^\circ
$$

The two sides you know decide which ratio to use. Here they were the
adjacent side and the hypotenuse, so the cosine was the right choice.
The tangent would have needed the height of the top of the ladder, and
nobody had measured that.

## How does the Pythagorean theorem join in?

The three ratios connect the sides of the triangle with its angles, and
the Pythagorean theorem connects the sides with each other. The two meet
in the identity $\sin^2\theta + \cos^2\theta = 1$, which is the
Pythagorean theorem divided by the square of the hypotenuse.

That identity is useful. If you know the sine of an acute angle, the
cosine is the square root of one minus the square of the sine. If
$\sin\theta = 0.6$, then
$\cos\theta = \sqrt{1 - 0.36} = \sqrt{0.64} = 0.8$. This is the 3, 4, 5
triangle again, shrunk until its hypotenuse is 1.

## What are the angles of elevation and depression?

You stand 30 m from the base of a building and look up at the top of it,
and your line of sight makes an angle of 35 degrees with the horizontal.
The 30 m is the adjacent side, and the height above your eyes is the
opposite side, so:

$$
\text{height above your eyes} = 30 \times \tan 35^\circ = 30 \times 0.700 = 21.0 \text{ m}
$$

If your eyes are 1.6 m above the ground, the building is about 22.6 m
tall.

The **angle of elevation** is the angle between the horizontal and your
line of sight when you look up at something, and the **angle of
depression** is the same kind of angle when you look down. If you look
up at a friend on a balcony and the friend looks down at you, the two
angles are equal. You share a single line of sight, and it makes equal
angles with your two horizontal lines because those lines are parallel.

## Your turn

**A right triangle has an angle of 60 degrees, and the side opposite it
is 9 cm. What is the hypotenuse?** The opposite side is $\sqrt{3}$ when
the hypotenuse is 2, so the hypotenuse is
$9 \times \frac{2}{\sqrt{3}} = 10.4$ cm.

**The hypotenuse of a right triangle is 25 m, and the side opposite one
angle is 15 m. What is the tangent of that angle?** The adjacent side is
$\sqrt{25^2 - 15^2} = 20$ m, so the tangent is 15 divided by 20, which
is 0.75.

**Why is it wrong to say that the tangent is the opposite side over the
hypotenuse?** Because that ratio is the sine. The tangent is the
opposite side divided by the adjacent side.

**The sine of an acute angle is 0.8. What is its cosine?** It is
$\sqrt{1 - 0.8^2} = \sqrt{0.36} = 0.6$, from the identity that links the
two.

**A 10 m ladder makes an angle of 30 degrees with the ground. How high up the wall does it reach?** The height is $10\sin 30^\circ = 5.0$ m, and the foot of the ladder is $10\cos 30^\circ = 8.7$ m from the wall.

## What to take away

The sine, the cosine and the tangent each compare two sides of a right
triangle, and the skill lies in naming those sides from the angle you
are using. A ratio gives you a missing side directly, and its inverse
gives you a missing angle. The special angles come out of the 45, 45, 90
and 30, 60, 90 triangles, and the Pythagorean theorem ties the sine to
the cosine, so you can find one from the other.
