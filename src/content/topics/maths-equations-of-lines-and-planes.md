---
title: "Equations of Lines and Planes"
level: 5
subject: maths
unit: "I"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A point and a direction give a line. A point and a perpendicular give a plane. From those two ideas come all the equations and all the construction problems."
---
A drone has to land on a sloping roof along a straight path. The program needs the equation of the roof and the equation of the path. If you can write both, you can answer everything else: where they meet, at what angle and after how long. This lesson is about writing them, starting from whatever you are given.

## What do you need for a line?

A point $P(x_0, y_0, z_0)$ and a **direction vector** $\vec{d} = (a, b, c)$. Then

$$
\begin{cases} x = x_0 + \lambda a \\ y = y_0 + \lambda b \\ z = z_0 + \lambda c \end{cases} \qquad\text{or}\qquad \frac{x - x_0}{a} = \frac{y - y_0}{b} = \frac{z - z_0}{c}
$$

They are called parametric and symmetric equations. A line can also be given as the crossing of two planes.

### How do you go from two planes to a point and a direction?

$$
r: \begin{cases} x + y - z = 2 \\ 2x - y + 3z = 1 \end{cases}
$$

**Solve the system** with $z = \lambda$: adding, $3x + 2\lambda = 3$, so $x = 1 - \frac{2\lambda}{3}$ and $y = 1 + \frac{5\lambda}{3}$. The point is $(1, 1, 0)$ and the direction $\left(-\frac{2}{3}, \frac{5}{3}, 1\right)$, or $(-2, 5, 3)$.

**Or multiply the normals.** The line lies in both planes, so it is perpendicular to both normal vectors: $(1, 1, -1) \times (2, -1, 3) = (2, -5, -3)$. It is the same direction, reversed. Then you still need a point, and $z = 0$ gives it.

## What do you need for a plane?

A point and a **normal** vector $\vec{n} = (A, B, C)$, perpendicular to it. For any point $(x, y, z)$ of the plane, the vector from $P$ is perpendicular to $\vec{n}$:

$$
A(x - x_0) + B(y - y_0) + C(z - z_0) = 0 \quad \Rightarrow \quad Ax + By + Cz + D = 0
$$

You can read the normal directly in the equation. In $2x - y + 5z = 7$ it is $(2, -1, 5)$.

If instead you have a point and **two directions** $\vec{u}$ and $\vec{v}$ inside the plane, the normal is $\vec{u} \times \vec{v}$. You can also write the determinant

$$
\begin{vmatrix} x - x_0 & y - y_0 & z - z_0 \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix} = 0
$$

### What does the plane look like?

Find where it cuts the axes. For $2x + 3y + 4z = 12$: (6, 0, 0), (0, 4, 0) and (0, 0, 3). Join them and you see the plane. If a coefficient is zero, the plane is parallel to that axis: $x + y = 4$ is a vertical wall.

## How do you build a plane from other data?

Every problem is reduced to finding a point and a normal, or a point and two directions.

| You are given | Point | Directions or normal |
| --- | --- | --- |
| three points $A$, $B$, $C$ | $A$ | $\vec{AB}$ and $\vec{AC}$ |
| a line $r$ and a point $P$ outside it | $P$ | $\vec{d_r}$ and $\vec{PQ}$, with $Q$ in $r$ |
| two lines that cross | the crossing | both directions |
| two parallel lines | a point of one | the direction, and the vector from one line to the other |
| contains $r$ and is parallel to $s$ | a point of $r$ | $\vec{d_r}$ and $\vec{d_s}$ |
| through $P$, perpendicular to $r$ | $P$ | normal $\vec{d_r}$ |
| through $P$, perpendicular to planes $\pi_1$ and $\pi_2$ | $P$ | normal $\vec{n_1} \times \vec{n_2}$ |

**Example 1. Three points.** $A(1, 0, 2)$, $B(3, 1, 1)$, $C(0, 2, 4)$. $\vec{AB} = (2, 1, -1)$ and $\vec{AC} = (-1, 2, 2)$. The normal is $(2 + 2, -(4 - 1), 4 + 1) = (4, -3, 5)$. The plane is $4(x - 1) - 3y + 5(z - 2) = 0$, or $4x - 3y + 5z = 14$. Check with $C$: $-6 + 20 = 14$.

**Example 2. A line and a point.** $r: \dfrac{x - 1}{2} = \dfrac{y}{1} = \dfrac{z + 1}{-1}$ and $P(3, 3, 0)$. Take $Q(1, 0, -1)$ in $r$. $\vec{QP} = (2, 3, 1)$ and $\vec{d} = (2, 1, -1)$. The normal is $\vec{d} \times \vec{QP} = (1 + 3, -(2 + 2), 6 - 2) = (4, -4, 4)$, or $(1, -1, 1)$. The plane: $x - y + z = 0$. Check: $P$ gives $3 - 3 + 0 = 0$, and $Q$ gives $1 - 0 - 1 = 0$.

## How do you build a line from conditions?

**Perpendicular to a plane through $P$:** the direction is the normal of the plane.

**Parallel to two planes through $P$:** the direction is $\vec{n_1} \times \vec{n_2}$.

**Perpendicular to a line and crossing it.** Through $P(2, 1, 5)$ and perpendicular to $s: (x, y, z) = (0, 1, 1) + \lambda(1, 1, 1)$. A general point of $s$ is $Q(\lambda, 1 + \lambda, 1 + \lambda)$. The vector $\vec{PQ} = (\lambda - 2, \lambda, \lambda - 4)$ must be perpendicular to $(1, 1, 1)$: $3\lambda - 6 = 0$ and $\lambda = 2$. So $Q = (2, 3, 3)$, and the line has the direction $\vec{PQ} = (0, 2, -2)$, or $(0, 1, -1)$.

Using a **general point** with a parameter, and writing the condition as an equation, solves most of the problems that don't fit the table.

## Your turn

**What does a line in space need to be determined?** A point and a direction vector. Two points are enough too, because they give the direction.

**What is the normal vector of the plane $3x - z + 8 = 0$?** $(3, 0, -1)$. The missing $y$ has the coefficient zero, and the plane is parallel to the y-axis.

**How do you find a direction vector of a line given as the crossing of two planes?** Take the cross product of the two normal vectors, or solve the system with one unknown as a parameter.

**How do you find the plane that contains a line and a point outside it?** Use the direction of the line and the vector from one of its points to the given point as the two directions of the plane.

**What is a general point of a line good for?** It has a single unknown, the parameter. Any condition on the point becomes an equation that gives you its value.

## What to take away

For a line, look for a point and a direction. For a plane, look for a point and a normal, or two directions whose cross product is the normal. The coefficients of the general equation are the normal vector. Translate the words of the problem into those ingredients, use a general point when a condition must be satisfied, and check the result with the points you know.
