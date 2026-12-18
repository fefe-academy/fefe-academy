---
title: "The Sine, the Cosine and the Tangent"
level: 3
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Three ratios turn an angle into a length and a length into an angle. And once you know them, you can work out how tall a tower is from the length of its shadow."
---
And a single number does not describe an angle, and an angle is not a length either, so you cannot compare an angle with a length until you have found a rule that bridges the two. And the bridge is a **ratio of two sides of a triangle**, and only three of those ratios matter, and they carry the names sine, cosine and tangent.

And an engineer who needs the height of a mast uses it, and an astronomer who needs the position of a star uses it. And the functions are old, because trigonometry grew out of Greek astronomy in the third century BC, and Indian mathematicians built the first tables of the ratios we now call sine.

And what makes the subject elegant is that the three ratios are not three unrelated facts. And they are built out of one right triangle, and they are tied to each other by algebra, and they extend beyond the triangle to every angle you can imagine.

## The right triangle that starts it all

And the starting point is a **right triangle**, a triangle with one angle of exactly 90 degrees. And the side opposite that right angle is the longest one and is called the **hypotenuse**. And the other two sides are named by where they sit relative to whichever angle you are interested in: the side across from your angle is the **opposite** side, and the side touching your angle and the right angle is the **adjacent** side.

And here is the observation that makes the whole thing work. And all right triangles that share one acute angle are **similar**, and similar triangles have proportional sides, so the ratio of two sides does not change when you make the triangle bigger. And that is why the ratio depends on the angle alone, and why a ratio can be *a function of an angle*.

$$
\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}
$$

And because the opposite and the adjacent sides together make the hypotenuse, the three ratios are not free to move independently. And dividing the sine by the cosine gives back the tangent:

$$
\frac{\sin\theta}{\cos\theta} = \frac{\text{opposite}/\text{hypotenuse}}{\text{adjacent}/\text{hypotenuse}} = \frac{\text{opposite}}{\text{adjacent}} = \tan\theta
$$

And a fourth identity comes from the Pythagorean theorem, since the squares of the two legs add to the square of the hypotenuse, and dividing through by the square of the hypotenuse gives:

$$
\sin^2\theta + \cos^2\theta = 1
$$

And that equation is why you can always recover one ratio from the other two, and it saves a great deal of arithmetic.

## The unit circle, and what happens beyond the right triangle

And there is a problem with the triangle definition. And it only covers angles between 0 and 90 degrees, and a scientist needs the sine of 220 degrees.

And the fix comes from the **unit circle**, a circle of radius 1 centered at the origin of a coordinate plane. And you draw a ray from the origin, turn through the angle $\theta$ measured from the positive horizontal axis, and the ray meets the circle at a point $(x, y)$. And then the definition is:

$$
\cos\theta = x, \qquad \sin\theta = y
$$

And because the point is always on the unit circle, $x^2 + y^2 = 1$ is automatic, and the identity $\sin^2\theta + \cos^2\theta = 1$ falls out of the picture rather than out of algebra. And the tangent is the slope of the ray itself, $\frac{y}{x}$, and it blows up when $x$ passes through zero, which is what happens at 90 degrees where the right triangle version also stops working.

And in the second quadrant the $x$ coordinate is negative and the $y$ coordinate is positive, so the cosine is negative and the sine is positive, and in the third quadrant both are negative.

## Degrees and radians

And there are two ways to measure an angle, and mixing them up is the single most common source of wrong answers.

And a **degree** is one 360th of a full turn, so a right angle is 90 degrees. And a **radian** is the angle at the center of a circle subtended by an arc whose length equals the radius, so a full turn is $2\pi$ radians, a right angle is $\frac{\pi}{2}$ radians, and one radian works out at about 57.3 degrees.

And the two are connected by the formula:

$$
\theta_{\text{rad}} = \theta_{\text{deg}} \times \frac{\pi}{180}
$$

And every computer language expects radians, and so a scientific calculator has a mode switch, and if the answer you get is nonsense the first thing to check is that switch.

## The inverse functions

And each of the three functions has an inverse, and the inverse answers a different question. And the sine answers "what is the ratio for this angle", and its inverse, written $\arcsin$, answers "what angle gives this ratio".

And these are different from the reciprocal, so $\frac{1}{\sin\theta}$ is the cosecant and is not $\arcsin(\theta)$.

And when you use an inverse function you have to name the branch you are on, because the sine goes up and comes back down and there are two angles in a full turn with the same sine. And the convention is that $\arcsin$ returns an angle between $-90$ and $90$ degrees, and $\arccos$ returns one between 0 and 180 degrees.

### Worked calculation: reading a triangle and finding an angle

And a ladder 6.0 m long leans against a vertical wall and makes an angle of 40 degrees with the horizontal ground. And we want the height its top reaches, and how far its foot is from the wall.

And the ladder is the hypotenuse, the height up the wall is opposite the 40 degree angle, and the ground distance is adjacent. And the sine gives the height:

$$
h = 6.0 \sin 40^\circ = 6.0 \times 0.643 = 3.9 \text{ m}
$$

And the cosine gives the distance of the foot from the wall:

$$
d = 6.0 \cos 40^\circ = 6.0 \times 0.766 = 4.6 \text{ m}
$$

## Where this shows up in the sciences

And in physics the same three ratios appear every time a quantity is split into parts. And a force of 50 N pointing 30 degrees above the horizontal pushes with a horizontal component of $50\cos 30^\circ = 43$ N and a vertical component of $50\sin 30^\circ = 25$ N, and the vertical part is what holds a satellite in orbit.

## Your turn

**What is the sine of 30 degrees, and where does it come from?** It is 0.5, and it comes from a right triangle with hypotenuse 2 and opposite side 1, so the ratio is 1 divided by 2.

**A right triangle has an opposite side of 5 cm and a hypotenuse of 13 cm. What is the sine of the marked angle?** The sine is 5 over 13, which is about 0.385.

**Why can the tangent of 90 degrees not be found from a right triangle?** Because the opposite side would have to be infinite, and the ray at 90 degrees is vertical and never meets the horizontal axis at all.

**A circle of radius 1 is centered at the origin, and a ray meets it at the point $(-0.5, 0.866)$. What are the sine and the cosine of the angle?** The cosine is the $x$ coordinate, which is $-0.5$, and the sine is the $y$ coordinate, which is $0.866$.

**Your calculator is set to radians and you want the sine of 40 degrees. What should you type?** Either switch the calculator to degrees, or type $\sin(40 \times \pi/180)$, which is $\sin(0.698)$ and gives 0.643.

## What to take away

The sine, the cosine and the tangent are three ratios of the sides of a right triangle, and they depend on the angle alone because similar triangles keep their ratios. And the unit circle extends them to every angle, and gives the sign and the special values for free. And degrees and radians measure the same thing in different units, and the identity $\sin^2\theta + \cos^2\theta = 1$ links the two main ones so that you never have to guess.
