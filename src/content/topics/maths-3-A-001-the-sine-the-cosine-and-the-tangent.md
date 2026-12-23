---
title: "The Sine, the Cosine and the Tangent"
level: 3
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Three ratios connect an angle with the sides of a triangle. Once you know them, you can work out how tall a tower is from the length of its shadow and the angle of the sun."
---
How can you compare an angle with a length? They are different kinds of
quantity, so you cannot compare them directly. What connects them is the
**ratio of two sides of a right triangle**. As soon as you fix one of
its acute angles, that ratio is fixed too, however large or small the
triangle is. Three of these ratios do most of the work, and they are
called the sine, the cosine and the tangent.

An engineer uses them to find the height of a mast, and an astronomer
uses them to find the position of a star. The idea is old. Trigonometry
grew out of Greek astronomy in the third century BC, and Indian
mathematicians made the earliest known tables of the ratio we now call
the sine.

All three ratios come from the same right triangle, so algebra ties them
to each other. They also reach beyond the triangle, to angles of any
size.

## Where do the three ratios come from?

The starting point is a **right triangle**, a triangle with one angle of
exactly 90 degrees. The side opposite that right angle is the longest
one, and it is called the **hypotenuse**. The names of the other two
depend on which acute angle you are interested in. The side across from
your angle is the **opposite** side, and the side between your angle and
the right angle is the **adjacent** side.

Everything rests on one observation. All right triangles that share an
acute angle are **similar**, and similar triangles have proportional
sides, so the ratio of two sides does not change when you make the
triangle bigger. The ratio depends on the angle alone, which is why it
can be *a function of an angle*.

$$
\sin\theta = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta = \frac{\text{opposite}}{\text{adjacent}}
$$

The three ratios are linked to each other. If you divide the sine by the
cosine, the hypotenuse cancels, and what is left is the tangent:

$$
\frac{\sin\theta}{\cos\theta} = \frac{\text{opposite}/\text{hypotenuse}}{\text{adjacent}/\text{hypotenuse}} = \frac{\text{opposite}}{\text{adjacent}} = \tan\theta
$$

A second identity comes from the Pythagorean theorem. The squares of the
two legs add up to the square of the hypotenuse, and dividing everything
by the square of the hypotenuse gives:

$$
\sin^2\theta + \cos^2\theta = 1
$$

With these two identities, one ratio is enough. If you know the sine of
an acute angle, you can work out its cosine and its tangent without ever
finding the angle.

## How does the unit circle go beyond right triangles?

The triangle definition only covers angles between 0 and 90 degrees. A
wheel can turn through 220 degrees, and you may need the sine of that
angle too.

The answer is the **unit circle**, a circle of radius 1 centered at the
origin of a coordinate plane. You draw a ray from the origin along the
positive $x$-axis and turn it counterclockwise through the angle
$\theta$. The ray meets the circle at a point $(x, y)$, and the
definition is:

$$
\cos\theta = x, \qquad \sin\theta = y
$$

The point is always on the unit circle, so $x^2 + y^2 = 1$, and that is
the identity $\sin^2\theta + \cos^2\theta = 1$ again. The tangent is the
slope of the ray, $\frac{y}{x}$. It has no value when $x$ is zero, which
happens at 90 and at 270 degrees, because you cannot divide by zero.

The signs follow from the picture. Between 90 and 180 degrees $x$ is
negative and $y$ is positive, so the cosine is negative and the sine is
positive. Between 180 and 270 degrees both are negative, and between 270
and 360 degrees only the sine is.

## What are degrees and radians?

There are two common ways to measure an angle, and mixing them up gives
wrong answers that are easy to miss.

A **degree** is one 360th of a full turn, so a right angle is 90
degrees. A **radian** is the angle at the center of a circle whose arc
is exactly as long as the radius. A full turn is $2\pi$ radians, a right
angle is $\frac{\pi}{2}$ radians, and one radian is about 57.3 degrees.

To convert degrees into radians, use this formula:

$$
\theta_{\text{rad}} = \theta_{\text{deg}} \times \frac{\pi}{180}
$$

Almost every programming language expects radians. A scientific
calculator can work in either, and when an answer makes no sense, its
angle setting is the first thing to check.

## What are the inverse functions?

Each of the three functions has an inverse, and the inverse answers the
opposite question. The sine answers "what is the ratio for this angle",
and its inverse, written $\arcsin$, answers "what angle gives this
ratio".

Calculators often label it $\sin^{-1}$, which looks like a reciprocal
and is not one. The reciprocal, $\frac{1}{\sin\theta}$, is a different
function called the cosecant.

An inverse function has to choose one angle, because two different
angles in a full turn usually have the same sine. By convention
$\arcsin$ and $\arctan$ return an angle between $-90$ and $90$ degrees,
and $\arccos$ returns one between 0 and 180 degrees.

## How do you find the sides of a triangle from an angle?

A ladder 6.0 m long leans against a vertical wall and makes an angle of
40 degrees with the horizontal ground. How high does its top reach, and
how far is its foot from the wall?

The ladder is the hypotenuse, the height up the wall is opposite the 40 degree angle, and the ground distance is adjacent. The sine gives the height:

$$
h = 6.0 \sin 40^\circ = 6.0 \times 0.643 = 3.9 \text{ m}
$$

The cosine gives the distance of the foot from the wall:

$$
d = 6.0 \cos 40^\circ = 6.0 \times 0.766 = 4.6 \text{ m}
$$

If you had measured the height instead, the inverse function would give
you back the angle, because $\arcsin\frac{3.86}{6.0} = 40^\circ$.

## Where does this show up in the sciences?

In physics the same three ratios appear every time a quantity is split
into parts. Suppose you pull a sled with a force of 50 N, and the rope
points 30 degrees above the horizontal. The horizontal part of the force
is $50\cos 30^\circ = 43$ N, and it drags the sled forward. The vertical
part is $50\sin 30^\circ = 25$ N, and it lifts the front of the sled a
little, which reduces the friction with the snow.

## Your turn

**What is the sine of 30 degrees, and where does it come from?** It is
0.5. If you cut an equilateral triangle with sides of 2 in half, you get
a right triangle with a hypotenuse of 2 and a side of 1 opposite the 30
degree angle.

**A right triangle has a hypotenuse of 13 cm, and the side opposite one
of its angles is 5 cm. What is the sine of that angle?** The sine is 5
divided by 13, which is about 0.385.

**Why can the tangent of 90 degrees not be found from a right
triangle?** Because a triangle cannot have a second right angle. On the
unit circle the cosine of 90 degrees is 0, so finding the tangent would
mean dividing by zero.

**A circle of radius 1 is centered at the origin, and a ray meets it at the point $(-0.5, 0.866)$. What are the sine and the cosine of the angle?** The cosine is the $x$ coordinate, which is $-0.5$, and the sine is the $y$ coordinate, which is $0.866$.

**Your calculator is set to radians and you want the sine of 40 degrees. What should you type?** Either switch the calculator to degrees, or type $\sin(40 \times \pi/180)$, which is $\sin(0.698)$ and gives 0.643.

## What to take away

The sine, the cosine and the tangent are ratios of the sides of a right
triangle, and they depend on the angle alone, because similar triangles
keep their ratios. The unit circle extends them to every angle and shows
their signs. Degrees and radians measure the same thing in different
units, so check which one your calculator is using. The identity
$\sin^2\theta + \cos^2\theta = 1$ links the sine and the cosine of every
angle.
