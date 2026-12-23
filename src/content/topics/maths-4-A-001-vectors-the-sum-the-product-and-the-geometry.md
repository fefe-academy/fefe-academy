---
title: "Vectors: The Sum, the Product and the Geometry"
level: 4
subject: maths
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A vector is a quantity with a size and a direction, and once you can add and multiply them, forces, velocities and fields all become simple."
---
What is a vector, and what problem do vectors solve? A **vector** is a
quantity that has both a **magnitude** and a **direction**. A force of
20 N pulling north and a force of 20 N pulling east are different, and a
single number cannot tell them apart. A vector can, because it carries
the direction along with the size.

People were already combining forces with a parallelogram of arrows in
Newton's time, and the algebra of vectors took shape in the nineteenth
century. It works because arrows in the plane and pairs of numbers such
as $(3, 4)$ follow exactly the same rules.

Once you can add two forces, you can find the single force that replaces
them. Once you can multiply two vectors, you can tell whether they are
perpendicular and how much of one lies along the other.

## How do you add and scale vectors?

Two operations are at the heart of vector arithmetic.

The first is **vector addition**. In a drawing, you put the tail of the
second arrow at the head of the first, and the sum, called the
**resultant**, runs from the tail of the first to the head of the
second. In numbers, you add the corresponding components.

The second is **scalar multiplication**, where you multiply a vector by
a plain number. The number changes the length of the vector, and if it
is negative it also reverses the direction.

These operations follow the rules you already know from numbers. The
order in which you add does not matter, and multiplying a sum by a
number is the same as multiplying each part of it.

### How do you add forces using vectors?

Two people push a box. One pushes with 30 N at 30 degrees north of east,
and the other pushes with 40 N at 60 degrees north of east. The
components of the first force are $30\cos 30^\circ = 26.0$ N east and
$30\sin 30^\circ = 15.0$ N north. The components of the second are
$40\cos 60^\circ = 20.0$ N east and $40\sin 60^\circ = 34.6$ N north.

Adding the components gives 46.0 N east and 49.6 N north. The magnitude
of the resultant is $\sqrt{46.0^2 + 49.6^2}$, which is about 68 N, and
its direction is $\arctan\frac{49.6}{46.0}$, which is about 47 degrees
north of east.

## What is the dot product?

The **dot product** of two vectors is the sum of the products of corresponding components:

$$
\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3
$$

The dot product has a second formula, which is often more useful. It is
the product of the two magnitudes and the cosine of the angle between
the vectors:

$$
\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\theta
$$

Because the two formulas give the same number, you can find an angle
from components alone. If the dot product is zero and neither vector is
the zero vector, the cosine is zero and the two vectors are
**perpendicular**. You can test any pair of vectors that way without
finding the angle.

### How does the dot product give the angle?

Take $\mathbf{a} = (3, 4)$ and $\mathbf{b} = (-2, 5)$. The dot product
is $3(-2) + 4(5) = -6 + 20 = 14$. The magnitudes are $|\mathbf{a}| = 5$
and $|\mathbf{b}| = \sqrt{29} = 5.39$, so
$\cos\theta = \frac{14}{5 \times 5.39} = 0.520$, and the angle is 58.7
degrees.

## What is the cross product?

The **cross product** is defined for vectors in three dimensions, and
the result is another vector. It is perpendicular to both of the vectors
you multiplied, and its magnitude is the area of the parallelogram they
span.

$$
\mathbf{a} \times \mathbf{b} = (a_2b_3 - a_3b_2,\; a_3b_1 - a_1b_3,\; a_1b_2 - a_2b_1)
$$

Its magnitude is $|\mathbf{a}||\mathbf{b}|\sin\theta$. The cross product
is therefore zero when the vectors are parallel, which gives you a test
for parallel vectors too.

### How do you calculate a cross product?

Take $\mathbf{a} = (1, 0, 0)$ and $\mathbf{b} = (0, 1, 0)$. The cross
product is
$(0 \times 0 - 0 \times 1,\; 0 \times 0 - 1 \times 0,\; 1 \times 1 - 0 \times 0) = (0, 0, 1)$.
Its magnitude is 1, the area of the unit square that the two vectors
span, and it points straight up out of the plane. That agrees with the
**right-hand rule**: if the fingers of your right hand curl from the
first vector to the second, your thumb points along the cross product.

## What do the two products mean geometrically?

The dot product gives the **projection** of one vector onto another,
because $\mathbf{a}\cdot\hat{\mathbf{b}}$ is the length of the shadow
that $\mathbf{a}$ casts along the direction of $\mathbf{b}$. The cross
product gives a **normal**, a vector perpendicular to the plane that
contains the other two. Half the length of the cross product is the area
of the triangle that has the two vectors as sides.

The angle between two vectors is always taken between 0 and 180 degrees.
When it is larger than 90 degrees its cosine is negative, and so is the
dot product. The projection then points the opposite way.

## Where are vectors unavoidable?

In mechanics, forces and accelerations are vectors, and Newton's second
law $\mathbf{F} = m\mathbf{a}$ is a vector equation. In three dimensions
it stands for three equations, one for each component.

In electricity, the electric field gives a vector at every point of
space. The force on a charge $q$ is $q\mathbf{E}$, so the direction of
the field decides which way the charge is pushed.

In optics, the polarization of light is described by a vector. A
polarizing filter lets through the component of the electric field along
one direction and blocks the component perpendicular to it.

Two more terms are worth knowing. The **zero vector** has no length and
no particular direction, and adding it to another vector changes
nothing. Two vectors are **parallel** when one is a multiple of the
other, and lines and planes in space are described with parallel and
perpendicular vectors.

Components also have a picture. In two dimensions, any vector can be
written as a combination of two perpendicular unit vectors, one along
the $x$-axis and one along the $y$-axis. Those two vectors are called a
**basis**, and the numbers in front of them are the components.

## Your turn

**What is the magnitude of the vector $(3, -4)$?** It is $\sqrt{3^2 + (-4)^2} = \sqrt{25} = 5$.

**Are the vectors $(1, 2)$ and $(2, -1)$ perpendicular?** They are,
because their dot product is $1(2) + 2(-1) = 0$ and neither of them is
the zero vector.

**What is the angle between the vectors $(1, 0)$ and $(1, 1)$?** The dot
product is 1 and the magnitudes are 1 and $\sqrt{2}$, so
$\cos\theta = \frac{1}{\sqrt{2}} = 0.707$ and the angle is 45 degrees.

**A force of 6 N points east and a force of 8 N points north. What is
the magnitude of the resultant?** The two forces are perpendicular, so
it is $\sqrt{6^2 + 8^2} = 10$ N.

**What does a cross product of zero tell you?** It tells you that the
two vectors are parallel, or that one of them is the zero vector.

## What to take away

A vector has a magnitude and a direction. You add two vectors by joining
them head to tail, and you scale one by multiplying it by a number. The
dot product is the product of the magnitudes and the cosine of the
angle, and it is zero when two nonzero vectors are perpendicular. The
cross product is a vector perpendicular to both, and its magnitude is
the area of the parallelogram they span.
