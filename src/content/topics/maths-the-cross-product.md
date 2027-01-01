---
title: "The Cross Product"
level: 5
subject: maths
unit: "H"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Multiply two vectors and get a third one that stands perpendicular on both. Learn to calculate it without sign errors and to use it for areas, normals and distances."
---
Open a stubborn jar. You push sideways, and the lid moves **upward**. Push the other way, and it goes down. Somehow, a force to the side and an arm of a few centimeters have produced something that points in a third direction, at right angles to both. Nature does this all the time, with wrenches, with magnets, with spinning tops. So mathematicians invented a product that does the same.

## Calculating it

$$
\vec u\times\vec v = \begin{vmatrix} \vec\imath & \vec\jmath & \vec k \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \end{vmatrix} = (u_2v_3 - u_3v_2,\; u_3v_1 - u_1v_3,\; u_1v_2 - u_2v_1)
$$

To find a component, cover its column and take the small determinant. In the middle one, **change the sign**.

**Example 1.** $\vec u = (2, 1, 3)$, $\vec v = (1, 4, -2)$: first: $1\cdot(-2) - 3\cdot4 = -14$; second: $-(2\cdot(-2) - 3\cdot1) = 7$; third: $8 - 1 = 7$. $\vec u\times\vec v = (-14, 7, 7)$.

**Check every time** with two dot products: $-28 + 7 + 21 = 0$ ✓, $-14 + 28 - 14 = 0$ ✓. It takes ten seconds, and it catches nearly every mistake.

## What it means

- **Direction:** perpendicular to both, given by the right-hand rule. Fingers from $\vec u$ to $\vec v$, and the thumb points the way.
- **Length:** $|\vec u\times\vec v| = |\vec u||\vec v|\sin\alpha$ = the **area of the parallelogram** of $\vec u$ and $\vec v$.

![Two arrows lying on a table and spanning a parallelogram. A third arrow stands upright on them, and a right hand shows the direction.](/figures/thumbrule.svg)

| | Dot product | Cross product |
| --- | --- | --- |
| result | a number | a vector |
| zero when | perpendicular | parallel |
| contains | $\cos\alpha$ | $\sin\alpha$ |
| swapping | the same | changes the sign |
| good for | angles, shadows | normals, areas |

**Example 2.** $\vec v\times\vec u = -(\vec u\times\vec v)$. That's why the order matters with a screw. And $\vec u\times\vec u = \vec0$.

Also, the brackets matter: $(\vec\imath\times\vec\imath)\times\vec\jmath = \vec0$, but $\vec\imath\times(\vec\imath\times\vec\jmath) = \vec\imath\times\vec k = -\vec\jmath$. The cross product isn't associative. So never leave the brackets out.

## Areas

**Example 3.** The area of the triangle $A(1, 0, 0)$, $B(0, 2, 0)$, $C(0, 0, 3)$: $\overrightarrow{AB} = (-1, 2, 0)$, $\overrightarrow{AC} = (-1, 0, 3)$. Cross product: $(6, 3, 2)$, length 7. Triangle: $\frac72 = 3.5$.

Any two sides work. And whichever corner you start from, you get the same area.

**Example 4.** The **height** of this triangle on the side $BC$: $|BC| = \sqrt{4 + 9} = 3.61$. Area = $\frac12\cdot3.61\cdot h$: $h = \frac7{\sqrt{13}} = 1.94$.

**Example 5.** That's also the **distance of a point from a line** in space. $P(3, 1, 2)$, line through $A(1, 1, 0)$ with the direction $\vec d = (1, 2, 2)$. $\overrightarrow{AP} = (2, 0, 2)$; $\overrightarrow{AP}\times\vec d = (0 - 4, 2 - 4, 4 - 0) = (-4, -2, 4)$, length 6. Distance $= \frac{|\overrightarrow{AP}\times\vec d|}{|\vec d|} = \frac63 = 2$. Parallelogram divided by its base is its height.

![A parallelogram built from a point and a line's direction. Its height is the distance from the point to the line.](/figures/heightbase.svg)

## Normal vectors

**Example 6.** The plane through $A(1, 2, 0)$, $B(3, 1, 1)$, $C(0, 1, 2)$. Directions $(2, -1, 1)$ and $(-1, -1, 2)$. Normal: $(-2 + 1, -1 - 4, -2 - 1) = (-1, -5, -3)$, or nicer $(1, 5, 3)$. Plane: $x + 5y + 3z = 11$. All three points fit: $1 + 10 = 11$, $3 + 5 + 3 = 11$, $5 + 6 = 11$ ✓.

**Example 7.** Three points are on **one line** if the cross product of their connections is $\vec0$. $A(1, 1, 1)$, $B(2, 3, 0)$, $C(4, 7, -2)$: $(1, 2, -1)$ and $(3, 6, -3)$: $\vec0$. Yes.

**Example 8.** Find a unit vector perpendicular to $(1, 1, 0)$ and $(0, 1, 2)$: $(2, -2, 1)$, length 3: $\pm\frac13(2, -2, 1)$. There are two, one on each side.

## In physics

**Example 9.** **Torque:** $\vec M = \vec r\times\vec F$. A wrench with $\vec r = (0.3, 0, 0)$ m and the force $\vec F = (0, 40, 30)$ N: $\vec M = (0, -9, 12)$ N·m, size 15 N·m.

**Example 10.** **A charge in a magnetic field:** $\vec F = q\,\vec v\times\vec B$. Always perpendicular to the velocity. So a magnetic field can steer a particle but never speed it up.

## With parameters

**Example 11.** For which $k$ does the triangle with the sides $\vec u = (1, k, 0)$ and $\vec v = (0, 1, 2)$ have an area of 1.5? $\vec u\times\vec v = (2k, -2, 1)$, length $\sqrt{4k^2 + 5} = 3$: $k = \pm1$.

**Example 12.** $|\vec u| = 5$, $|\vec v| = 4$, $\vec u\cdot\vec v = 12$. Find $|\vec u\times\vec v|$. Use $|\vec u\times\vec v|^2 + (\vec u\cdot\vec v)^2 = |\vec u|^2|\vec v|^2$: $400 - 144 = 256$: 16. It's nothing but $\sin^2 + \cos^2 = 1$ in a fancy dress.

And what about $(\vec u + \vec v)\times(\vec u - \vec v)$? Multiply out, and keep the order: $-\vec u\times\vec v + \vec v\times\vec u = -2\,\vec u\times\vec v$. So the parallelogram made of the two diagonals has twice the area of the original one. With numbers you'd have said "how strange". With letters, you can see why.

## Your turn

**Which component of the cross product needs a change of sign?** The middle one.

**How do you check a cross product?** Its dot product with each of the two vectors has to be 0.

**What does the length of $\vec{u} \times \vec{v}$ mean?** It's the area of the parallelogram of $\vec{u}$ and $\vec{v}$.

**$\vec{u} \times \vec{v} = \vec{0}$, and neither of them is zero. What follows?** They're parallel.

**What's $\vec{v} \times \vec{u}$ if $\vec{u} \times \vec{v} = (1, -2, 5)$?** $(-1, 2, -5)$.

## What to take away

The cross product stands perpendicular on both vectors, and its length is the area of their parallelogram. Check it with two dot products.
