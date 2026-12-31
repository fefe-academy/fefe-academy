---
title: "Vectors and Their Components"
level: 3
subject: physics
unit: "A"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Split an arrow into a horizontal and a vertical part, add the parts, and put the arrow together again. This tool is behind almost everything that follows."
---
You row across a river, always pointing at the tree on the other side. When you arrive, you are 50 meters downstream of the tree. The water has carried you sideways while you rowed forward. Your real movement has two parts, and each one happens as if the other didn't exist. Learning to separate those parts, and to join them again, is the most useful skill in this level.

## Which quantities are vectors?

A **scalar** is fully described by a number and a unit: mass, time, temperature, energy. A **vector** also needs a direction: displacement, velocity, acceleration, force.

You draw a vector as an arrow and write it with a small arrow on top, $\vec{v}$. Its length is called the **magnitude**, written $|\vec{v}|$ or simply $v$. It is always positive.

## How do you find the components?

Place the vector at the origin of a pair of axes. Let $\theta$ be the angle with the positive x-axis. The horizontal and vertical "shadows" of the arrow are its **components**. The arrow is the hypotenuse of a right triangle, so

$$
v_x = v\cos\theta \qquad v_y = v\sin\theta
$$

![A vector drawn from the origin at an angle theta above the x-axis, with dashed lines to both axes that mark its horizontal and vertical components.](/figures/components.svg)

**Example 1.** A force of 50 N acts at 37° above the horizontal. $F_x = 50\cos 37° = 39.9$ N and $F_y = 50\sin 37° = 30.1$ N. Pulling with that rope is the same as pulling 39.9 N forward and 30.1 N upward at once.

### Does cosine always go with $x$?

Only if the angle is measured from the x-axis. If you are given the angle with the vertical, the roles change. The safe rule is this: **the side that touches the angle uses the cosine**.

Components carry a **sign**. To the left and down are negative. A vector of 10 units at 150° has $v_x = 10\cos 150° = -8.66$ and $v_y = 5$. If you use the angle from the positive x-axis, the calculator gives you the signs.

## How do you go back?

From the components, use the Pythagorean theorem and the tangent:

$$
v = \sqrt{v_x^2 + v_y^2} \qquad \tan\theta = \frac{v_y}{v_x}
$$

**Be careful with the quadrant.** For $v_x = -3$ and $v_y = 4$, the calculator says $\tan^{-1}\left(\frac{4}{-3}\right) = -53.1°$. That points down and to the right. The vector points up and to the left, so the angle is $180° - 53.1° = 126.9°$. A quick drawing avoids the mistake.

## How do you write a vector with $\hat{\imath}$ and $\hat{\jmath}$?

$\hat{\imath}$ is an arrow of length 1 along the x-axis, and $\hat{\jmath}$ is the same along the y-axis. They are called **unit vectors**. Any vector in the plane is a number of steps along each:

$$
\vec{v} = v_x\,\hat{\imath} + v_y\,\hat{\jmath}
$$

The force of example 1 is $\vec{F} = 39.9\,\hat{\imath} + 30.1\,\hat{\jmath}$ N. The magnitude and the angle, or the two components: both contain the same information. The second form is better for calculating.

## How do you add vectors?

Add the components separately, x with x and y with y:

$$
\vec{a} + \vec{b} = (a_x + b_x)\,\hat{\imath} + (a_y + b_y)\,\hat{\jmath}
$$

You can't add the magnitudes, unless the arrows point in the same direction. Two forces of 3 N and 4 N can give anything between 1 N and 7 N. If they are perpendicular, they give 5 N.

**Example 2.** A hiker walks 4 km to the east and then 6 km at 60° north of east. How far is the hiker from the start?

| | x (km) | y (km) |
| --- | --- | --- |
| first part | 4 | 0 |
| second part | $6\cos 60° = 3$ | $6\sin 60° = 5.20$ |
| total | 7 | 5.20 |

$d = \sqrt{7^2 + 5.20^2} = 8.72$ km, at an angle of $\tan^{-1}\frac{5.20}{7} = 36.6°$ north of east. The hiker walked 10 km and is 8.72 km away.

**Example 3. The river.** The boat moves at 2 m/s across a river 100 m wide, and the water flows at 1 m/s. Time to cross: $\frac{100}{2} = 50$ s, with only the perpendicular part. In that time the water carries the boat $1 \times 50 = 50$ m. Its real speed is $\sqrt{2^2 + 1^2} = 2.24$ m/s. The current doesn't delay the boat at all. It only moves the point of arrival.

## Your turn

**What is the difference between a scalar and a vector?** A scalar is described by a number and its unit. A vector needs a direction as well, like a force or a velocity.

**A vector of magnitude 8 makes an angle of 90° with the x-axis. What are its components?** $v_x = 8\cos 90° = 0$ and $v_y = 8\sin 90° = 8$. It has only a vertical part.

**If you are given the angle with the vertical, which component uses the cosine?** The vertical one, because it is the side that touches the angle.

**Can the sum of two vectors of 5 N and 8 N have a magnitude of 2 N?** It can't. The smallest possible sum is 3 N, when they point in opposite directions, and the largest is 13 N.

**Why must you draw the vector before you trust the angle on the calculator?** The inverse tangent only gives angles between −90° and 90°. If the x component is negative, you have to add 180°.

## What to take away

Any vector in a plane can be split into two perpendicular components: the cosine for the side next to the angle and the sine for the other. To add vectors, add their components with their signs. To recover the magnitude, use the Pythagorean theorem, and for the direction, the tangent and a drawing. Perpendicular movements don't affect each other.
