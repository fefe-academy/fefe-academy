---
title: "The Vectors That Move an Object in Space"
level: 5
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A vector in three dimensions does the same job as a vector in two, and it does it with one more number. And that is enough to describe any motion in the universe."
---
And a vector in three dimensions has three components instead of two, and everything else follows the same rules. And the extra component is exactly what you need to describe rotation, because a rotation in the plane is one angle while a rotation in space is three.

And the reason vectors matter more here than in the plane is that three dimensions is where the physics actually lives. And every force, every velocity and every acceleration in the world has three components.

## The three-dimensional vector

And a vector $\mathbf{v} = (v_x, v_y, v_z)$ has magnitude:

$$
|\mathbf{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}
$$

And a **unit vector** has magnitude 1, and there are three special ones, and they are written $\mathbf{i}$, $\mathbf{j}$ and $\mathbf{k}$, and they point along the three axes.

And the **direction cosines** of a vector are the cosines of the angles it makes with each axis, and they satisfy $\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$, because the direction cosines are the components of the unit vector along the same direction.

### Worked calculation: magnitude and direction

And the vector is $\mathbf{v} = (2, 3, 6)$. And the magnitude is $\sqrt{4 + 9 + 36} = \sqrt{49} = 7$. And the unit vector is $\frac{1}{7}(2, 3, 6) = (0.286, 0.429, 0.857)$, and the direction cosines are those three numbers.

And the check is Pythagoras in the unit vector: $0.082 + 0.184 + 0.735 = 1.001$, which is 1 to within rounding.

## The dot product and the angle

And the **dot product** in three dimensions is the sum of the products of corresponding components, and it equals the product of the magnitudes times the cosine of the angle between them:

$$
\mathbf{a} \cdot \mathbf{b} = a_xb_x + a_yb_y + a_zb_z = |\mathbf{a}||\mathbf{b}|\cos\theta
$$

And in three dimensions the dot product is the tool for finding the angle between two directions and for testing perpendicularity.

### Worked calculation: the angle between two vectors

And $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (2, 0, -1)$. And the dot product is $2 + 0 - 3 = -1$. And the magnitudes are $\sqrt{14} = 3.74$ and $\sqrt{5} = 2.24$. And so $\cos\theta = \frac{-1}{3.74 \times 2.24} = -0.119$, and $\theta = 96.8$ degrees.

And the angle is slightly more than a right angle, and the negative dot product says so.

## The cross product

And the **cross product** is a vector, and it is perpendicular to both vectors you multiplied, and its magnitude is the area of the parallelogram they span:

$$
\mathbf{a} \times \mathbf{b} = (a_yb_z - a_zb_y,\\; a_zb_x - a_xb_z,\\; a_xb_y - a_yb_x)
$$

And it has the special property that it is **anticommutative**, so $\mathbf{a} \times \mathbf{b} = -(\mathbf{b} \times \mathbf{a})$, which is the algebraic signature of a rotation.

### Worked calculation: the cross product

And $\mathbf{a} = (1, 0, 0)$ and $\mathbf{b} = (0, 1, 0)$. And the cross product is $(0 \times 0 - 0 \times 1,\\; 0 \times 0 - 1 \times 0,\\; 1 \times 1 - 0 \times 0) = (0, 0, 1)$. And the magnitude is 1, the area of the unit square they span, and the direction is up out of the plane by the right-hand rule.

And with $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (4, 5, 6)$ the cross product is $(12 - 15,\\; 12 - 6,\\; 5 - 8) = (-3, 6, -3)$, and its magnitude is $\sqrt{9 + 36 + 9} = \sqrt{54} = 7.35$, and the area of the parallelogram is 7.35 square units.

## The equation of a line in space

And a line in space needs a point and a direction, and the **vector equation** is:

$$
\mathbf{r} = \mathbf{a} + t\mathbf{d}
$$

And $t$ is a parameter that runs along the line, and $\mathbf{a}$ is a point on it and $\mathbf{d}$ is its direction. And the same equation describes a particle moving, with $t$ as time and $\mathbf{r}$ as position, and then $\mathbf{d}$ is the velocity.

### Worked calculation: a line and a moving particle

And the line is $\mathbf{r} = (1, 2, 3) + t(0, 0, 2)$. And at $t = 0$ the point is $(1, 2, 3)$, and at $t = 4$ it is $(1, 2, 11)$, and the particle moves straight up at 2 units per second.

And the distance between two points on the line is $|t_2 - t_1| |\mathbf{d}|$, which is $2|t_2 - t_1|$, and that is the speed times the time.

## Rotations in three dimensions

And the three basic rotations are about each of the three axes, and each is a rotation of a single angle in a coordinate plane with the third coordinate left alone.

And a rotation of angle $\theta$ about the $z$-axis is:

$$
\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ z \end{pmatrix}
$$

And the general rotation in space is three such rotations in sequence, one about each axis, and the order matters because rotations do not commute.

And there is a reason this is worth doing with matrices rather than with trigonometry. And three rotations in sequence is a product of three matrices, and the product is one matrix, and that single matrix is the whole rotation. And so a graphics engine applies one matrix to a vertex rather than three sets of trigonometry, and that is the difference between a program that runs and one that does not.

## Where the sciences need this

And in physics a torque is a cross product, $\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}$, and that is why the torque of a force is zero when the force acts along the line to the pivot.

And the angular momentum of a rotating body is $\mathbf{L} = \mathbf{I}\boldsymbol{\omega}$, where $\mathbf{I}$ is the inertia tensor, which is a matrix whose entries depend on the distribution of the mass.

And in robotics the position and orientation of a joint are a position vector and a rotation matrix, and that pair is called a **pose**, and the mathematics of walking a robot is the mathematics of composing poses.

## Your turn

**Find the magnitude of the vector $(1, 1, 1)$.** It is $\sqrt{3} = 1.73$ units.

**Are the vectors $(1, 1, 0)$ and $(1, -1, 0)$ perpendicular?** Their dot product is $1 - 1 + 0 = 0$, so yes they are perpendicular.

**Find the cross product of $(1, 2, 0)$ and $(0, 0, 3)$.** It is $(2 \times 3 - 0 \times 0,\\; 0 \times 0 - 1 \times 3,\\; 0) = (6, -3, 0)$.

**What does a negative dot product tell you about two vectors?** That the angle between them is more than 90 degrees, so they point in broadly opposite directions.

**A particle moves along $\mathbf{r}(t) = (2t, t^2, 3)$. What is its velocity at $t = 1$?** Differentiating component by component gives $\mathbf{v}(t) = (2, 2t, 0)$, so the velocity at $t = 1$ is $(2, 2, 0)$ units per second.

## What to take away

A vector in three dimensions has three components, and the magnitude, dot product and cross product all extend with an extra term rather than a new idea. And the dot product gives the angle and the cross product gives a perpendicular direction and an area. And the vector equation of a line describes both a geometric line and a moving particle, and that is the form every three-dimensional physics problem takes.
