---
title: "The Coordinates and Components of a Vector"
level: 4
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Every vector can be written as a column of numbers, and that form makes vectors easy to add, to subtract and to put into a computer."
---
How do you calculate with a vector instead of drawing it? You write it
as a **column of components**, the numbers that say how far it goes
along each direction. In two dimensions that is a pair $(a, b)$, and in
three dimensions it is three numbers. The arrow shows you what the
vector means, and the components let you calculate with it.

Written this way, geometry becomes arithmetic. You add two vectors by
adding their numbers, you find the angle between them with a dot
product, and you can check every step.

## What are position vectors and free vectors?

A **position vector** is the arrow from the origin to a point, and it is written as the coordinates of the point: the point $(3, 4)$ has position vector $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$.

A vector does not depend on where you draw it. The arrow from $(1, 1)$
to $(3, 5)$ is the same vector as the arrow from $(5, 5)$ to $(7, 9)$,
because both go 2 to the right and 4 up. A vector that can be moved
around like this is called a **free vector**, and you can always slide
it until it starts at the origin.

### How do you find the vector between two points?

To find the vector from $A = (1, 2)$ to $B = (5, 9)$, you subtract the
coordinates of $A$ from those of $B$, component by component:

$$
\overrightarrow{AB} = (5 - 1,\; 9 - 2) = (4, 7)
$$

The rule is that you subtract the starting point from the end point. The
vector the other way is therefore $\overrightarrow{BA} = (-4, -7)$.

## What are magnitude, direction and unit vectors?

The **magnitude** of a vector $\mathbf{v} = (v_1, v_2, v_3)$ is:

$$
|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}
$$

The **direction** is given by the **direction cosines**, the cosines of
the angles that the vector makes with the coordinate axes. They are the
components divided by the magnitude:

$$
\cos\alpha = \frac{v_1}{|\mathbf{v}|}, \qquad \cos\beta = \frac{v_2}{|\mathbf{v}|}, \qquad \cos\gamma = \frac{v_3}{|\mathbf{v}|}
$$

A **unit vector** has a magnitude of 1, and it is written with a hat,
$\hat{\mathbf{v}}$. You get the unit vector in the direction of
$\mathbf{v}$ by dividing $\mathbf{v}$ by its magnitude.

### How do you calculate a unit vector and direction?

The vector is $\mathbf{v} = (3, 4)$. Its magnitude is 5, so the unit
vector is
$\hat{\mathbf{v}} = \left(\frac{3}{5}, \frac{4}{5}\right) = (0.6, 0.8)$.
The direction cosines are 0.6 and 0.8, and the angle from the horizontal
is $\arctan\frac{4}{3} = 53.1$ degrees.

You can check that the unit vector really has a magnitude of 1, because
$0.6^2 + 0.8^2 = 0.36 + 0.64 = 1$.

## How do you resolve a vector into components?

Splitting a vector into its components is called **resolution**, and it
is the reverse of adding. For a vector of magnitude $r$ at an angle
$\theta$ to the horizontal, the components are:

$$
v_x = r\cos\theta, \qquad v_y = r\sin\theta
$$

### How do you resolve a force into components?

A rope tows a boat with a force of 30 N, at an angle of 25 degrees to
the boat's heading. The forward pull is $30\cos 25^\circ = 27.2$ N, and
the sideways pull is $30\sin 25^\circ = 12.7$ N.

## How do you find the projection of one vector onto another?

In components the dot product is plain arithmetic. You multiply the
corresponding components and add the results.

The **projection** of $\mathbf{a}$ onto $\mathbf{b}$ is the length of
$\mathbf{a}$ measured along the direction of $\mathbf{b}$. You find it
by dividing the dot product by the magnitude of $\mathbf{b}$, which
gives $\frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{b}|}$.

### How do you calculate the projection of a vector?

Take $\mathbf{a} = (3, 4)$ and $\mathbf{b} = (1, 0)$. The dot product is
3 and the magnitude of $\mathbf{b}$ is 1, so the projection of
$\mathbf{a}$ onto $\mathbf{b}$ is 3. That makes sense, because
$\mathbf{b}$ points along the horizontal axis and the horizontal
component of $\mathbf{a}$ is 3.

## How do you add and subtract in components?

To add $\mathbf{a} = (a_1, a_2)$ and $\mathbf{b} = (b_1, b_2)$, you add
the first components to each other and the second components to each
other. To subtract, you subtract them in the same way. To scale a vector
by a number $k$, you multiply every component by $k$.

### How do you calculate vector addition and subtraction?

Take $\mathbf{a} = (5, -2)$ and $\mathbf{b} = (-1, 4)$. The sum is
$(5 - 1, -2 + 4) = (4, 2)$, and the difference is
$(5 + 1, -2 - 4) = (6, -6)$. Their magnitudes are $\sqrt{20} = 4.47$ and
$\sqrt{72} = 8.49$.

## What do vectors say about triangles?

The sides of a triangle can be written as vectors, and that gives you a
short proof of the cosine rule. If two sides leave the same corner as
the vectors $\mathbf{a}$ and $\mathbf{b}$, the third side is the vector
$\mathbf{a} - \mathbf{b}$, which runs from the tip of $\mathbf{b}$ to
the tip of $\mathbf{a}$. The square of its length is the dot product of
$\mathbf{a} - \mathbf{b}$ with itself.

### How do you obtain the cosine rule from vectors?

Two sides of a triangle have lengths 3 and 4, and they meet at an angle
of 60 degrees. The square of the third side is:

$$
|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2\mathbf{a}\cdot\mathbf{b} = 9 + 16 - 2(3)(4)\cos 60^\circ = 25 - 12 = 13
$$

The third side is $\sqrt{13} = 3.61$. The cosine rule,
$c^2 = a^2 + b^2 - 2ab\cos C$, is this same calculation with letters
instead of numbers.

## How are vectors used in the sciences?

In physics, the velocity of a projectile splits into a horizontal part
that stays the same and a vertical part that gravity keeps changing. The
electric field at a point is a vector as well. The field of a positive
point charge points away from the charge, the field of a negative one
points toward it, and both get weaker with the square of the distance.

In biology, blood speeds up where an artery narrows, because the same
volume has to pass through a smaller area every second. The velocity
vector gets longer there, and its direction follows the artery.

In astronomy, the velocity of a star is described by its components
along three perpendicular axes. The component along our line of sight is
called the **radial velocity**. It produces the Doppler shift that tells
us how fast the star is moving toward us or away from us.

## Your turn

**What is the vector from $(2, 3)$ to $(7, 1)$?** You subtract the
starting point from the end point, which gives
$(7 - 2, 1 - 3) = (5, -2)$.

**What is the magnitude of the vector $(2, 3, 6)$?** It is
$\sqrt{4 + 9 + 36} = \sqrt{49} = 7$, the length of the arrow.

**What is the unit vector in the direction of $(3, 4)$?** The magnitude
is 5, so you divide both components by 5 and get $(0.6, 0.8)$.

**A vector of magnitude 10 points 60 degrees above the horizontal. What are its components?** The horizontal is $10\cos 60^\circ = 5.0$ and the vertical is $10\sin 60^\circ = 8.7$.

**What is the projection of $(2, 3)$ onto $(1, 1)$?** The dot product is 5 and the magnitude of $(1,1)$ is $\sqrt{2}$, so the projection is $\frac{5}{\sqrt{2}} = 3.54$.

## What to take away

A vector in components is a list of numbers, one for each direction, and
it does not depend on where you draw the arrow. The magnitude is the
square root of the sum of the squares of the components, and a unit
vector is the vector divided by its magnitude. Resolving a vector gives
you its components, and adding vectors is adding those components.
