---
title: "Areas and Volumes with the Cross and Triple Products"
level: 5
subject: maths
unit: "F"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two vectors make a parallelogram and three make a slanted box. The cross product and the triple product measure them, without a single angle."
---
You need the area of a triangular sail. You know the coordinates of its three corners and nothing else: no angles, no heights. The old formula, base times height over two, would take a page. With vectors it takes two lines, and the same idea measures the volume of a tent.

## What does the cross product give you?

$$
\vec{u} \times \vec{v} = \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix}
$$

It is a **vector** perpendicular to both. Its direction follows the right-hand rule, and its length is

$$
|\vec{u} \times \vec{v}| = |\vec{u}||\vec{v}|\sin\theta
$$

That is exactly the area of the parallelogram whose sides are $\vec{u}$ and $\vec{v}$. The base is $|\vec{u}|$ and the height is $|\vec{v}|\sin\theta$. The triangle is half of it.

**The sail.** Its corners are $A(1, 0, 2)$, $B(3, 1, 4)$ and $C(1, 3, 3)$, in meters. $\vec{AB} = (2, 1, 2)$ and $\vec{AC} = (0, 3, 1)$:

$$
\vec{AB} \times \vec{AC} = \begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ 2 & 1 & 2 \\ 0 & 3 & 1 \end{vmatrix} = (1 - 6, \ -(2 - 0), \ 6 - 0) = (-5, -2, 6)
$$

Its length is $\sqrt{25 + 4 + 36} = \sqrt{65}$. The area is $\frac{\sqrt{65}}{2} = 4.03$ m².

### How do you check a cross product?

Take the dot product with each of the original vectors. Both must be zero. $(-5, -2, 6)\cdot(2, 1, 2) = -10 - 2 + 12 = 0$, and $(-5, -2, 6)\cdot(0, 3, 1) = -6 + 6 = 0$. The minus sign in the middle component is the usual source of mistakes, and this check finds it at once.

Remember that the order matters: $\vec{v} \times \vec{u} = -\vec{u} \times \vec{v}$. For an area it doesn't matter, because you take the length.

## How do you find a height?

The height of a triangle is twice its area divided by the base. In the sail, the height from $C$ to the side $AB$ is

$$
h = \frac{|\vec{AB} \times \vec{AC}|}{|\vec{AB}|} = \frac{\sqrt{65}}{3} = 2.69 \text{ m}
$$

You have found the distance from a point to a line in space, and nobody told you the formula.

## What does the triple product give you?

The **scalar triple product** is $[\vec{u}, \vec{v}, \vec{w}] = \vec{u}\cdot(\vec{v} \times \vec{w})$, and it equals the determinant of the three:

$$
[\vec{u}, \vec{v}, \vec{w}] = \begin{vmatrix} u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \\ w_1 & w_2 & w_3 \end{vmatrix}
$$

Its absolute value is the volume of the **parallelepiped**, the slanted box with those three edges. The base has the area $|\vec{v} \times \vec{w}|$, and the dot product multiplies it by the height.

A **tetrahedron**, the pyramid with four triangular faces, takes up a sixth of that box. The triangle is half of the base, and a pyramid is a third of a prism: $\frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$.

![A slanted box with edges u, v and w, and inside it the tetrahedron with the same three edges, which takes up a sixth of the volume.](/figures/triple-product.svg)

**The tent.** Its corners are $A(0, 0, 0)$, $B(3, 0, 0)$, $C(1, 4, 0)$ and $D(1, 1, 2)$:

$$
V = \frac{1}{6}\begin{vmatrix} 3 & 0 & 0 \\ 1 & 4 & 0 \\ 1 & 1 & 2 \end{vmatrix} = \frac{24}{6} = 4 \text{ m}^3
$$

If the determinant is zero there is no volume. The four points lie in one plane, and that is the test you use for coplanar points.

### How do you find the height of a tetrahedron?

Volume of the box divided by the area of its base. From $D$ to the base $ABC$: $\vec{AB} \times \vec{AC} = (0, 0, 12)$, with length 12, and the triple product is 24. The height is $\frac{24}{12} = 2$ m. Here you could see it in the coordinate of $D$, but the method works for any tilted tetrahedron.

## How do you solve it backward?

**Example.** $A(1, 1, 0)$, $B(0, 2, 1)$, $C(2, 0, 3)$. Find the points $D$ of the z-axis for which the tetrahedron $ABCD$ has a volume of 2.

A point of the z-axis is $D(0, 0, t)$. $\vec{AB} = (-1, 1, 1)$, $\vec{AC} = (1, -1, 3)$, $\vec{AD} = (-1, -1, t)$:

$$
\begin{vmatrix} -1 & 1 & 1 \\ 1 & -1 & 3 \\ -1 & -1 & t \end{vmatrix} = (t - 3 - 1) - (1 + 3 + t) = -8
$$

The determinant doesn't depend on $t$, so the volume is always $\frac{8}{6} = \frac{4}{3}$, and there is no such point. What does it mean? The z-axis is parallel to the plane $ABC$, so all its points are at the same height above it.

In most problems you do get a $t$. Then remember the **absolute value**: $|\det| = 6V$ gives two equations and two points, one on each side of the plane.

## Your turn

**What does the length of $\vec{u} \times \vec{v}$ measure?** The area of the parallelogram whose sides are the two vectors. Half of it is the area of the triangle.

**How can you check that a cross product is right?** Its dot product with each of the two original vectors must be zero, because it is perpendicular to both.

**What is the volume of a tetrahedron whose edges from one corner give a determinant of $-30$?** Take the absolute value and divide by 6: $\frac{30}{6} = 5$ cubic units.

**What does it mean if the triple product of three vectors is zero?** The vectors are coplanar, so the box they form is flat and has no volume.

**How do you find the height of a triangle in space from its coordinates?** Divide the length of the cross product, which is twice the area, by the length of the side you use as a base.

## What to take away

The length of the cross product is the area of a parallelogram, and half of it is the area of a triangle. The absolute value of the determinant of three vectors is the volume of a slanted box, and a sixth of it is that of a tetrahedron. Divide an area by a base or a volume by an area, and you get a height. When a volume is given, the absolute value usually leads to two solutions.
