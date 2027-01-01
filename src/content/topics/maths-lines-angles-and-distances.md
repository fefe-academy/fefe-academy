---
title: "Lines, Angles and Distances"
level: 4
subject: maths
unit: "E"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Worked problems in the plane with vectors: angles from dot products, distances from normal vectors, and complete triangles from three points."
---
Three points on a map, $A(1, 2)$, $B(7, 4)$ and $C(3, 8)$, in kilometers. How long is each road between them, what angle do the roads make at $A$, how much land do they enclose, and where should you build a hospital at the same distance from the three towns? With vectors, each question takes two or three lines. We will answer all of them.

## How do you find an angle with vectors?

Use the dot product and solve for the cosine:

$$
\cos\theta = \frac{\vec{u}\cdot\vec{v}}{|\vec{u}||\vec{v}|}
$$

From $A$ the roads go along $\vec{AB} = (6, 2)$ and $\vec{AC} = (2, 6)$. Their lengths are both $\sqrt{40} = 6.32$ km, and the dot product is $12 + 12 = 24$. So $\cos\theta = \frac{24}{40} = 0.6$, and $\theta = 53.1°$.

Both vectors must start at the corner where you want the angle. With $\vec{BA}$ and $\vec{AC}$ you would get the supplement, 126.9°.

### How do you find the angle between two lines?

Take a direction vector of each one, and put an **absolute value** on the dot product, because the angle between two lines is the acute one:

$$
\cos\theta = \frac{|\vec{u}\cdot\vec{v}|}{|\vec{u}||\vec{v}|}
$$

For $r: 2x - y + 3 = 0$ and $s: 3x + y - 1 = 0$, the direction vectors are $(1, 2)$ and $(1, -3)$. The dot product is $1 - 6 = -5$, and $\cos\theta = \frac{5}{\sqrt{5}\sqrt{10}} = 0.7071$. The lines cross at 45°. The normal vectors $(2, -1)$ and $(3, 1)$ give the same result, because turning both arrows by 90° doesn't change the angle between them.

## How do you use distances to finish the triangle?

The line $AB$ has the direction $(3, 1)$ and passes through $A$: $x - 3y + 5 = 0$. The height from $C$ is

$$
h = \frac{|3 - 24 + 5|}{\sqrt{10}} = \frac{16}{\sqrt{10}} = 5.06 \text{ km}
$$

The area is $\frac{1}{2} \times \sqrt{40} \times \frac{16}{\sqrt{10}} = 16$ km².

There is an even faster way. The area of the triangle formed by two vectors is half of the absolute value of a small determinant:

$$
A = \frac{1}{2}|u_x v_y - u_y v_x| = \frac{1}{2}|6 \times 6 - 2 \times 2| = 16
$$

### Where should the hospital go?

It must be on the perpendicular bisectors. For $AB$, the midpoint is (4, 3) and the normal is $(3, 1)$: $3x + y - 15 = 0$. For $AC$, the midpoint is (2, 5) and the normal is $(1, 3)$: $x + 3y - 17 = 0$. Solve the system: $x = 3.5$ and $y = 4.5$. The distance to $A$ is $\sqrt{2.5^2 + 2.5^2} = 3.54$ km, and it is the same to $B$ and $C$.

## How do you find a line from a condition?

Often the unknown is a line. Write it with one unknown letter and use the condition to find it.

**Example.** Find the lines through $P(2, 1)$ at a distance of 2 from the origin.

A line through $P$ with slope $m$ is $mx - y + 1 - 2m = 0$. Its distance to the origin is

$$
\frac{|1 - 2m|}{\sqrt{m^2 + 1}} = 2 \quad \Rightarrow \quad (1 - 2m)^2 = 4(m^2 + 1) \quad \Rightarrow \quad 1 - 4m = 4 \quad \Rightarrow \quad m = -\frac{3}{4}
$$

That gives $3x + 4y - 10 = 0$. The squares of $m$ canceled, so there is only one slope. But from a point outside a circle there should be two tangents. The missing one is **vertical**: $x = 2$ is also at a distance of 2 from the origin. Lines with a slope never include the vertical one, so check it separately.

### How do you find the bisector of the angle between two lines?

A point on it has the same distance to both lines. For $3x - 4y + 1 = 0$ and $4x + 3y - 7 = 0$:

$$
\frac{|3x - 4y + 1|}{5} = \frac{|4x + 3y - 7|}{5}
$$

With equal signs, $x + 7y - 8 = 0$, and with opposite signs, $7x - y - 6 = 0$. Two lines have two bisectors, and those are always perpendicular to each other.

## Your turn

**Why must both vectors start at the same corner when you look for the angle of a triangle?** If one of them points toward the corner instead of away from it, the dot product changes its sign and you get the supplement of the angle.

**When is the dot product of two vectors zero?** When they are perpendicular, or when one of them is the zero vector. The cosine of 90° is zero.

**What is the area of the triangle with corners $(0, 0)$, $(5, 1)$ and $(2, 4)$?** Half of the determinant: $\frac{1}{2}|5 \times 4 - 1 \times 2| = 9$ square units.

**Why do you check the vertical line separately?** A vertical line has no slope, so it can't appear in a family written as $y = mx + b$, even when it satisfies the condition.

**How are the two bisectors of a pair of lines related?** They are perpendicular to each other, since they cut in half two angles that together make 180°.

## What to take away

The dot product gives angles, the normal vector gives distances, and a small determinant gives areas. Start both vectors at the corner of the angle, and use the absolute value for the angle between lines. To find an unknown line, write it with one letter, translate the condition into an equation, and check whether a vertical line also works.
