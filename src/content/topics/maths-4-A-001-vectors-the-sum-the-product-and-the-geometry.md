---
title: "Vectors: The Sum, the Product and the Geometry"
level: 4
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A vector is a quantity with a size and a direction, and once you can add and multiply them, forces, velocities and fields all become simple."
---
And a **vector** is a quantity that has both a **magnitude** and a **direction**. And a force of 20 N pulling north and a force of 20 N pulling east are different quantities, and a plain number cannot tell them apart, and that is exactly the problem vectors solve.

And the idea is old. And it was introduced in geometry and in mechanics for displacements, forces and velocities, and it took a long time before mathematicians noticed that the same rules apply to ordinary tuples of numbers like $(3, 4)$ and to arrows in the plane.

And the payoff is large. And the moment you can add two forces you can find the resultant, and the moment you can multiply two vectors you can ask whether they are perpendicular, and how much of one lies along the other.

## What makes a vector a vector

And two operations are what distinguish vector arithmetic from ordinary arithmetic, and they come with rules of their own.

And the first is **vector addition**, and geometrically you put the tail of the second arrow at the head of the first, and the resultant runs from the tail of the first to the head of the second. And algebraically you add the corresponding components.

And the second is **scalar multiplication**, where you multiply a vector by a plain number, and a positive number scales the vector without turning it, and a negative number reverses its direction as well as its length.

And the rules that follow from these two operations are the ones you actually need, and they are exactly the rules you would want a number to obey.

### Worked calculation: adding forces

And two people push a box. And one pushes with 30 N at 30 degrees north of east, and the other pushes with 40 N at 60 degrees north of east. And the components of the first are $30\cos 30^\circ = 26.0$ N east and $30\sin 30^\circ = 15.0$ N north, and the components of the second are $40\cos 60^\circ = 20.0$ N east and $40\sin 60^\circ = 34.6$ N north.

And adding component by component gives $46.0$ N east and $49.6$ N north. And the magnitude of the resultant is $\sqrt{46.0^2 + 49.6^2} = \sqrt{2116 + 2460} = \sqrt{4576} = 67.6$ N, and its direction is $\arctan(49.6/46.0) = 47.1$ degrees north of east.

## The dot product

And the **dot product** of two vectors is the sum of the products of corresponding components:

$$
\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3
$$

And it looks like arithmetic and it is not, because it has a second and much more useful definition. And the dot product is also the product of the magnitudes times the cosine of the angle between them:

$$
\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta
$$

And that gives the dot product its power. And a dot product of zero means the two vectors are perpendicular, and that is a test you can apply to any pair of vectors without ever finding the angle between them.

### Worked calculation: the dot product and the angle

And $\mathbf{a} = (3, 4)$ and $\mathbf{b} = (-2, 5)$. And the dot product is $3(-2) + 4(5) = -6 + 20 = 14$. And the magnitudes are $|\mathbf{a}| = 5$ and $|\mathbf{b}| = \sqrt{29} = 5.39$, and so $\cos\theta = \frac{14}{5 \times 5.39} = 0.520$, which is an angle of 58.7 degrees.

And a dot product of zero means the two vectors are perpendicular, and that is a test you can apply to any pair of vectors without ever finding the angle between them.

## The cross product

And the **cross product** only makes sense in three dimensions, and it is a vector again rather than a number. And it is perpendicular to both of the vectors you multiplied, and its magnitude is the area of the parallelogram they span.

$$
\mathbf{a} \times \mathbf{b} = (a_2b_3 - a_3b_2,\\; a_3b_1 - a_1b_3,\\; a_1b_2 - a_2b_1)
$$

And its magnitude is $|\mathbf{a}||\mathbf{b}|\sin\theta$, and so the cross product is zero exactly when the vectors are parallel, which is the parallel test.

### Worked calculation: the cross product

And $\mathbf{a} = (1, 0, 0)$ and $\mathbf{b} = (0, 1, 0)$. And the cross product is $(0 \times 0 - 0 \times 1,\\; 0 \times 0 - 1 \times 0,\\; 1 \times 1 - 0 \times 0) = (0, 0, 1)$. And the magnitude is 1, which is the area of the unit square the two vectors span, and the direction is straight up out of the plane, and by the right-hand rule the fingers curl from the first vector to the second and the thumb points up.

## The geometry of vectors

And three facts tie the algebra to the picture. And the dot product gives the **projection**, the component of one vector along another, because $\mathbf{a}\cdot\hat{\mathbf{b}}$ is the length of the shadow $\mathbf{a}$ casts in the direction of $\mathbf{b}$. And the cross product gives a **normal**, a vector perpendicular to the plane containing two others, which is what you need to find the area of a triangle from two sides.

And the angle between two vectors is always taken to be the smaller one, between 0 and 180 degrees, and that is why the dot product can be negative.

## Where vectors are unavoidable

And in mechanics every force is a vector and every acceleration is a vector, and Newton's second law $\mathbf{F} = m\mathbf{a}$ is a vector equation that is really three equations in three dimensions.

And in electricity the electric field is a vector field, and the force on a charge is $q\mathbf{E}$, and the direction of the field is what decides which way the charge moves.

And in waves and in optics the polarization of light is a vector, and a polarizer is exactly a device that keeps the component of the field along one direction and destroys the perpendicular one.

And there is one more piece of vocabulary worth having. And the **zero vector** is the vector with no magnitude and no direction, and it is the additive identity, because adding it to anything changes nothing. And a vector that is a multiple of another is **parallel** to it, and the whole language of lines, planes and surfaces is written in terms of parallel and perpendicular vectors.

And vectors also make the idea of a **basis** concrete. And in two dimensions any vector can be written as a combination of two perpendicular unit vectors, and that is the ordinary $x$ and $y$ coordinates, and the coefficients in that combination are exactly the components.

## Your turn

**What is the magnitude of the vector $(3, -4)$?** It is $\sqrt{3^2 + (-4)^2} = \sqrt{25} = 5$.

**Are the vectors $(1, 2)$ and $(2, -1)$ perpendicular?** Their dot product is $1(2) + 2(-1) = 0$, so yes they are perpendicular.

**What is the angle between the vectors $(1, 0)$ and $(1, 1)$?** The dot product is 1, the magnitudes are 1 and $\sqrt{2}$, so $\cos\theta = 0.707$ and the angle is 45 degrees.

**A vector of magnitude 6 N points east and one of magnitude 8 N points north. What is the magnitude of the resultant?** It is $\sqrt{6^2 + 8^2} = 10$ N, and that is the 6-8-10 right triangle.

**What does a cross product of zero tell you?** That the two vectors are parallel, or that one of them is the zero vector.

## What to take away

A vector has a magnitude and a direction, and it adds by joining head to tail and it scales by a plain number. And the dot product multiplies magnitudes by the cosine of the angle between the vectors and vanishes when they are perpendicular, and the cross product gives a perpendicular vector whose magnitude is the area they span. And between them they answer almost every question you can ask about directions.
