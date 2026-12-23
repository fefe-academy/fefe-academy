---
title: "Vectors That Move an Object in Space"
level: 5
subject: maths
unit: "C"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A vector in three dimensions works like a vector in two, with one more number. With it you can describe forces, motion and rotation in the space you live in."
---
How does a vector in three dimensions differ from one in two dimensions?
It has three components instead of two, so it can point anywhere in
space. You add, scale and measure vectors by the same rules as before,
and there is one new operation that has no counterpart in the plane, the
cross product.

The world has three dimensions, so this is the form that physics needs.
Every force, every velocity and every acceleration can have a component
along each of the three axes.

## What is a three-dimensional vector?

A vector $\mathbf{v} = (v_x, v_y, v_z)$ has the magnitude:

$$
|\mathbf{v}| = \sqrt{v_x^2 + v_y^2 + v_z^2}
$$

A **unit vector** has a magnitude of 1. The three unit vectors that
point along the axes have names of their own, $\mathbf{i}$, $\mathbf{j}$
and $\mathbf{k}$.

The **direction cosines** of a vector are the cosines of the angles it
makes with the three axes. They are also the components of the unit
vector in the same direction, and that is why
$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1$.

### How do you calculate magnitude and direction?

Take the vector $\mathbf{v} = (2, 3, 6)$. Its magnitude is
$\sqrt{4 + 9 + 36} = \sqrt{49} = 7$. The unit vector in the same
direction is $\frac{1}{7}(2, 3, 6) = (0.286, 0.429, 0.857)$, and those
three numbers are the direction cosines.

The squares of those three numbers should add up to 1, and they do:
$0.082 + 0.184 + 0.734 = 1.000$.

## How does the dot product give an angle?

The **dot product** of two vectors is the sum of the products of their
matching components. It also equals the product of their magnitudes and
the cosine of the angle between them:

$$
\mathbf{a} \cdot \mathbf{b} = a_xb_x + a_yb_y + a_zb_z = |\mathbf{a}||\mathbf{b}|\cos\theta
$$

That makes it the tool for finding the angle between two directions and
for testing whether they are perpendicular.

### How do you calculate the angle between two vectors?

Take $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (2, 0, -1)$. The dot
product is $2 + 0 - 3 = -1$, and the magnitudes are $\sqrt{14} = 3.742$
and $\sqrt{5} = 2.236$. That gives
$\cos\theta = \frac{-1}{3.742 \times 2.236} = -0.1195$, so
$\theta = 96.9$ degrees.

The angle is a little more than a right angle, which fits with the
negative dot product.

## What is the cross product?

The **cross product** of two vectors is a third vector that is
perpendicular to both of them, and its magnitude is the area of the
parallelogram that they span:

$$
\mathbf{a} \times \mathbf{b} = (a_yb_z - a_zb_y,\; a_zb_x - a_xb_z,\; a_xb_y - a_yb_x)
$$

The order matters. If you swap the two vectors the result points in the
opposite direction,
$\mathbf{a} \times \mathbf{b} = -(\mathbf{b} \times \mathbf{a})$, and
the cross product is called **anticommutative** for that reason. The
**right-hand rule** tells you which direction is which. Point the
fingers of your right hand along $\mathbf{a}$ and curl them toward
$\mathbf{b}$, and your thumb points along
$\mathbf{a} \times \mathbf{b}$.

### How do you calculate the cross product?

Take $\mathbf{a} = (1, 0, 0)$ and $\mathbf{b} = (0, 1, 0)$. The cross
product is
$(0 \times 0 - 0 \times 1,\; 0 \times 0 - 1 \times 0,\; 1 \times 1 - 0 \times 0) = (0, 0, 1)$.
Its magnitude is 1, the area of the unit square that the two vectors
span, and by the right-hand rule it points straight up.

With $\mathbf{a} = (1, 2, 3)$ and $\mathbf{b} = (4, 5, 6)$ the cross
product is $(12 - 15,\; 12 - 6,\; 5 - 8) = (-3, 6, -3)$. Its magnitude
is $\sqrt{9 + 36 + 9} = \sqrt{54} = 7.35$, so the parallelogram has an
area of 7.35 square units.

## What is the equation of a line in space?

A point and a direction fix a line in space, and its **vector equation**
is:

$$
\mathbf{r} = \mathbf{a} + t\mathbf{d}
$$

Here $\mathbf{a}$ is a point on the line, $\mathbf{d}$ is its direction,
and $t$ is a number that moves you along it. The same equation describes
a particle that moves at a constant velocity. Then $t$ is the time,
$\mathbf{r}$ is the position and $\mathbf{d}$ is the velocity.

### How do you follow a particle along a line?

A particle moves along $\mathbf{r} = (1, 2, 3) + t(0, 0, 2)$, with
distances in meters and $t$ in seconds. At $t = 0$ it is at $(1, 2, 3)$
and at $t = 4$ it is at $(1, 2, 11)$, so it moves straight up at 2
meters per second.

The distance between two points on the line is
$|t_2 - t_1| |\mathbf{d}|$, which is $2|t_2 - t_1|$ here. For a moving
particle that is the speed multiplied by the time.

## How do rotations work in three dimensions?

The three basic rotations turn space around one of the three axes. Each
of them is a rotation in a plane, with the third coordinate left alone.

A rotation by an angle $\theta$ around the $z$-axis is:

$$
\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ z \end{pmatrix}
$$

You can build any rotation in space from three rotations like this one,
so an orientation in space takes three angles, while one is enough in
the plane. The order matters. If you turn a book around one axis and
then around another, it usually ends up in a different position than if
you do it the other way around.

Matrices make this practical. Three rotations one after another are a
product of three matrices, and that product is a single matrix that does
the whole rotation. A graphics program works it out once and then
applies it to every point of an object.

## Where do the sciences need this?

In physics, torque is a cross product,
$\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F}$, where $\mathbf{r}$
goes from the pivot to the point where the force acts. If the force
points straight toward the pivot or straight away from it, the torque is
zero.

The angular momentum of a rotating body is
$\mathbf{L} = \mathbf{I}\boldsymbol{\omega}$, where
$\boldsymbol{\omega}$ is its angular velocity and $\mathbf{I}$ is the
**inertia tensor**, a matrix that describes how the mass is spread out.

In robotics, the position and the orientation of a joint are a vector
and a rotation matrix, and together they are called a **pose**. To find
out where a robot's hand is, you combine the poses of all the joints
from the base outward.

## Your turn

**What is the magnitude of the vector $(1, 1, 1)$?** It is
$\sqrt{1 + 1 + 1} = \sqrt{3}$, which is about 1.73 units.

**Are the vectors $(1, 1, 0)$ and $(1, -1, 0)$ perpendicular?** Their
dot product is $1 - 1 + 0 = 0$, so the angle between them is a right
angle.

**What is the cross product of $(1, 2, 0)$ and $(0, 0, 3)$?** It is
$(2 \times 3 - 0 \times 0,\; 0 \times 0 - 1 \times 3,\; 1 \times 0 - 2 \times 0) = (6, -3, 0)$.

**What does a negative dot product tell you about two vectors?** The
angle between them is more than 90 degrees, so one of them points partly
against the other.

**A particle moves along $\mathbf{r}(t) = (2t, t^2, 3)$. What is its velocity at $t = 1$?** Differentiating component by component gives $\mathbf{v}(t) = (2, 2t, 0)$, so the velocity at $t = 1$ is $(2, 2, 0)$ units per second.

## What to take away

A vector in three dimensions has three components, and the magnitude and
the dot product only gain one more term. The dot product gives you the
angle between two vectors. The cross product gives you a vector
perpendicular to both of them, and its magnitude is the area that they
span. The equation $\mathbf{r} = \mathbf{a} + t\mathbf{d}$ describes a
straight line, and also a particle that moves at a constant velocity.
