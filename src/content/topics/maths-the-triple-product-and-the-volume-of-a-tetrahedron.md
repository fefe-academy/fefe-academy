---
title: "The Triple Product and the Volume of a Tetrahedron"
level: 5
subject: maths
unit: "H"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One determinant gives the volume of a slanted box, and a sixth of it is a tetrahedron. Learn to calculate volumes, heights and whether four points lie in one plane."
---
Take a shoebox without a bottom and push it at one corner until it's leaning. All its edges are still as long as before, but there's less and less room inside, until it lies flat on the floor and has none at all. How much fits into a leaning box? You'd need the area of the base and the height, and the height's annoying to measure. There's a shortcut: write the three edges into a determinant, and you're done.

## The triple product

$$
[\vec u, \vec v, \vec w] = \vec u\cdot(\vec v\times\vec w) = \begin{vmatrix} u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3 \\ w_1 & w_2 & w_3 \end{vmatrix}
$$

It's a **number**, and its absolute value is the volume of the box (the parallelepiped) with the edges $\vec u$, $\vec v$, $\vec w$.

**Why?** $|\vec v\times\vec w|$ is the area of the base. The height is the shadow of $\vec u$ on the normal direction. Base times height is the dot product. Nothing more is going on.

**Example 1.** $\vec u = (2, 0, 1)$, $\vec v = (1, 3, 0)$, $\vec w = (0, 1, 4)$: $\det = 2(12 - 0) - 0 + 1(1 - 0) = 25$. Volume 25.

![A slanted box with three edge arrows. Its base is shaded, and the height is a dashed line at right angles to the base.](/figures/leaningbox.svg)

If the determinant's negative, the three arrows form a left-handed system. For the volume, take the absolute value.

- Swapping two vectors changes the sign; moving them around in a circle doesn't: $[\vec u, \vec v, \vec w] = [\vec v, \vec w, \vec u]$.
- It's zero exactly when the three vectors lie **in one plane**.

## The tetrahedron

A tetrahedron with the corners $A, B, C, D$ is a **sixth** of the box:

$$
V = \frac16\left|\left[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}\right]\right|
$$

Half of the base (a triangle instead of a parallelogram), times one third (a pyramid instead of a prism): $\frac12\cdot\frac13 = \frac16$.

**Example 2.** $A(1, 0, 0)$, $B(3, 1, 0)$, $C(1, 4, 1)$, $D(2, 1, 5)$. $(2, 1, 0)$, $(0, 4, 1)$, $(1, 1, 5)$: $\det = 2(20 - 1) - 1(0 - 1) = 39$. $V = 6.5$.

Always start all three vectors at the **same** corner. If you take $\overrightarrow{AB}$, $\overrightarrow{BC}$ and $\overrightarrow{CD}$, it works by luck too, but only for deep reasons, and with other mixtures it goes wrong.

**Example 3.** The tetrahedron cut off from the corner of the room by the plane $2x + 3y + 4z = 12$: it cuts the axes at 6, 4 and 3. $V = \frac{6\cdot4\cdot3}6 = 12$.

![The corner of a room with a slanted plane that cuts all three axes. The small pyramid in the corner is colored.](/figures/cornercut.svg)

## The height

**Example 4.** What's the height from $D$ to the face $ABC$ in Example 2? $\overrightarrow{AB}\times\overrightarrow{AC} = (2, 1, 0)\times(0, 4, 1) = (1, -2, 8)$: length $\sqrt{69}$. Height $= \frac{39}{\sqrt{69}} = 4.70$.

It's the same number as the distance from $D$ to the plane $ABC$. So you've got two ways, and one can check the other. The plane: $x - 2y + 8z = 1$. Distance from $D$: $\frac{|2 - 2 + 40 - 1|}{\sqrt{69}} = \frac{39}{\sqrt{69}}$ ✓.

## Four points in one plane?

**Example 5.** $A(1, 1, 1)$, $B(2, 3, 0)$, $C(0, 2, 3)$, $D(3, 2, -2)$. $(1, 2, -1)$, $(-1, 1, 2)$, $(2, 1, -3)$: $\det = 1(-3 - 2) - 2(3 - 4) - 1(-1 - 2) = -5 + 2 + 3 = 0$. Yes, they're in one plane. A table with these four feet wouldn't wobble.

**Example 6.** For which $k$ are $(1, k, 0)$, $(2, 1, k)$ and $(0, 1, 1)$ dependent? $1(1 - k) - k(2) = 1 - 3k = 0$: $k = \frac13$.

## Going backward

**Example 7.** $D$ lies on the line $(0, 0, 0) + t(1, 1, 1)$, and the tetrahedron with $A(1, 0, 0)$, $B(0, 1, 0)$, $C(0, 0, 2)$ should have the volume 3. $\overrightarrow{AB} = (-1, 1, 0)$, $\overrightarrow{AC} = (-1, 0, 2)$, $\overrightarrow{AD} = (t - 1, t, t)$. $\overrightarrow{AB}\times\overrightarrow{AC} = (2, 2, 1)$. $2(t - 1) + 2t + t = 5t - 2$. $|5t - 2| = 18$: $t = 4$ or $t = -3.2$. **Two** solutions, one on each side of the plane. Don't lose one by forgetting the absolute value.

**Example 8.** If $D$ runs along a line that's **parallel** to the plane $ABC$, the volume stays the same. Same base, same height. That's Cavalieri, with a determinant.

## More shapes

| Solid | Volume |
| --- | --- |
| box with the edges $\vec u, \vec v, \vec w$ | $\lvert\det\rvert$ |
| triangular prism | $\frac12\lvert\det\rvert$ |
| pyramid with a parallelogram as its base | $\frac13\lvert\det\rvert$ |
| tetrahedron | $\frac16\lvert\det\rvert$ |

**Example 9.** A pyramid-shaped tent: base $A(0, 0, 0)$, $B(3, 0, 0)$, $C(3, 4, 0)$, $D(0, 4, 0)$, tip $E(1, 2, 2.5)$. $\det$ of $\overrightarrow{AB}$, $\overrightarrow{AD}$, $\overrightarrow{AE}$: $3\cdot4\cdot2.5 = 30$. Volume 10 m³. The position of the tip (1, 2) doesn't matter, only its height.

**Example 10.** In a crystal, the smallest repeating cell is often a leaning box. Copper has one with the edges $\frac a2(1, 1, 0)$, $\frac a2(1, 0, 1)$, $\frac a2(0, 1, 1)$, with $a = 0.361$ nm. $\left|\det\right| = \frac{a^3}8\cdot2 = \frac{a^3}4 = 0.01176$ nm³. Exactly one atom belongs to it. With the mass of an atom, you get the density of copper: $\frac{63.5\text{ u}}{0.01176\text{ nm}^3} = 8.97$ g/cm³.

**Example 11.** $[\vec u, \vec v, \vec w] = 4$. Then $[2\vec u, \vec v, -3\vec w] = -24$, and $[\vec u + \vec v, \vec v, \vec w] = 4$, since adding one edge to another only shears the box. The rules of determinants are rules about boxes.

## Your turn

**What kind of thing is the triple product?** A number. Its absolute value is the volume of the box with the three vectors as edges.

**Why does the tetrahedron have a sixth of it?** Its base is half a parallelogram, and a pyramid has a third of the prism's volume.

**How do you test if four points lie in one plane?** The triple product of the three connections from one of them has to be 0.

**How do you find the height of a tetrahedron?** Triple product divided by the area of the base's parallelogram.

**$|5t - 2| = 18$: why are there two answers?** The point can be on either side of the base plane.

## What to take away

Three edges in a determinant: that's the volume of the box. A sixth of it is the tetrahedron, and zero means that everything's in one plane.
