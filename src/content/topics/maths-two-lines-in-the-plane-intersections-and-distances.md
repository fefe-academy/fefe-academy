---
title: "Two Lines in the Plane: Intersections and Distances"
level: 3
subject: maths
unit: "G"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Do two lines cross, and where? How far is a point from a line? Work with slopes, vectors and one compact formula."
---
A straight gas pipe runs under a field, and you want to build a house 50 m away from it at the very least. How do you measure the distance from a point to a line that goes on in both directions? The shortest way is the perpendicular one, and coordinates turn it into a short calculation.

## How can two lines be placed?

In the plane there are three possibilities: they cross at one point, they are parallel, or they are the same line. With the general equations $Ax + By + C = 0$ and $A'x + B'y + C' = 0$, compare the coefficients.

| Coefficients | Position |
| --- | --- |
| $\dfrac{A}{A'} \neq \dfrac{B}{B'}$ | they cross |
| $\dfrac{A}{A'} = \dfrac{B}{B'} \neq \dfrac{C}{C'}$ | parallel and different |
| $\dfrac{A}{A'} = \dfrac{B}{B'} = \dfrac{C}{C'}$ | the same line |

To find the crossing, solve the system. The lines $2x - y = 5$ and $x + 3y = 6$ meet at $(3, 1)$, since $6 - 1 = 5$ and $3 + 3 = 6$.

## How do you write parallel and perpendicular lines?

**Parallel:** same direction, so the same $A$ and $B$. Only $C$ changes. The line parallel to $3x - 4y + 1 = 0$ through $(2, 5)$ is $3x - 4y + C = 0$ with $6 - 20 + C = 0$, so $C = 14$.

**Perpendicular:** swap $A$ and $B$ and change one sign. Through the same point, $4x + 3y + C = 0$ with $8 + 15 + C = 0$, so $C = -23$.

With slopes, parallel lines have equal ones, and for perpendicular lines the product is $-1$: $m' = -\frac{1}{m}$. Why? If a line goes 4 to the right and 3 up, a quarter turn makes it go 3 to the left and 4 up. The slope $\frac{3}{4}$ becomes $-\frac{4}{3}$.

## How far is a point from a line?

Do it once by hand. How far is $P(7, 4)$ from the line $3x + 4y - 12 = 0$?

1. Write the perpendicular through $P$: $4x - 3y + C = 0$, with $28 - 12 + C = 0$ and $C = -16$.
2. Find where it meets the line. Solve $3x + 4y = 12$ and $4x - 3y = 16$: $x = 4$, $y = 0$. This point is the **foot** of the perpendicular.
3. Measure from $P$ to the foot: $\sqrt{3^2 + 4^2} = 5$.

If you do the same with letters, you get a formula that goes straight to the result:

$$
d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}
$$

Here $\frac{|21 + 16 - 12|}{\sqrt{9 + 16}} = \frac{25}{5} = 5$. Put the coordinates of the point into the equation of the line, take the absolute value, and divide by the length of the perpendicular vector $(A, B)$.

The line must be in general form, with zero on one side. If it is $y = 2x + 1$, write $2x - y + 1 = 0$ first.

### How far apart are two parallel lines?

Take any point of one and find its distance to the other. For $3x + 4y - 12 = 0$ and $3x + 4y + 8 = 0$, the point (4, 0) lies on the first. Its distance to the second is $\frac{|12 + 8|}{5} = 4$.

## What angle do two lines make?

Each line makes an angle with the x-axis whose tangent is its slope. The angle between them is the difference. For $y = 3x - 1$ and $y = \frac{1}{2}x + 2$, the angles are $\tan^{-1} 3 = 71.6°$ and $\tan^{-1} 0.5 = 26.6°$. The lines form an angle of exactly 45°.

If the difference is more than 90°, take its supplement, because the angle between two lines is the smaller one.

## How do you solve a complete problem about a triangle?

A triangle has its corners at $A(1, 1)$, $B(7, 3)$ and $C(3, 7)$. Find the height from $C$ and the area.

The side $AB$ has the direction $(6, 2)$, or $(3, 1)$. Its equation is $x - 3y + C = 0$ with $1 - 3 + C = 0$, so $x - 3y + 2 = 0$. The height from $C$ is the distance from $C$ to that line:

$$
h = \frac{|3 - 21 + 2|}{\sqrt{1 + 9}} = \frac{16}{\sqrt{10}} = 5.06
$$

The base is $|\vec{AB}| = \sqrt{40} = 2\sqrt{10}$. The area is $\frac{1}{2} \times 2\sqrt{10} \times \frac{16}{\sqrt{10}} = 16$. The square roots cancel, which is a sign that things are going well.

## Your turn

**Are the lines $2x - 3y + 1 = 0$ and $4x - 6y + 5 = 0$ parallel?** Yes. The coefficients of $x$ and $y$ are proportional, but the constant terms don't follow the same ratio, so they are parallel and different.

**What is the slope of a line perpendicular to $y = \frac{2}{5}x + 1$?** It is the opposite of the reciprocal: $-\frac{5}{2}$. The product of the two slopes is $-1$.

**Why is the distance from a point to a line measured along the perpendicular?** Any other path to the line is the hypotenuse of a right triangle that has the perpendicular as a leg, so it is longer.

**What do you get if you use the distance formula for a point that lies on the line?** You get zero, because the coordinates satisfy the equation and the numerator vanishes.

**How do you find the distance between two parallel lines?** Choose any point on one of them and calculate its distance to the other. It is the same for every point.

## What to take away

Two lines cross, are parallel or coincide, and the ratios of their coefficients tell you which. Parallel lines share $A$ and $B$, and for a perpendicular you swap them and change one sign. The distance from a point to a line is $|Ax_0 + By_0 + C|$ divided by $\sqrt{A^2 + B^2}$. With these tools you can find heights, areas and centers of triangles from the coordinates alone.
