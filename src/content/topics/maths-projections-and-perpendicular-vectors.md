---
title: "Projections and Perpendicular Vectors"
level: 4
subject: maths
unit: "E"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The shadow of one arrow on another, and the quickest way to turn an arrow by 90 degrees. Two small tools that solve half of plane geometry."
---
At noon, the Sun stands right above a slanting pole, and its shadow on the ground is short. How long? It only depends on the pole's length and on its angle. You could say that the shadow is the part of the pole that runs along the ground. All the rest goes up, and the ground doesn't notice it. With arrows, you can cast a shadow on anything you like, and the lamp always shines at a right angle.

## The shadow

![An arrow u and below it an arrow v. From the tip of u, a dashed line falls perpendicularly onto v and cuts off the projection.](/figures/shadowproj.svg)

The length of the shadow of $\vec u$ on $\vec v$ is $|\vec u|\cos\alpha$. And since $\vec u \cdot \vec v = |\vec u||\vec v|\cos\alpha$:

$$
\text{proj} = \frac{\vec u \cdot \vec v}{|\vec v|} \qquad \overrightarrow{\text{proj}} = \frac{\vec u \cdot \vec v}{|\vec v|^2}\,\vec v
$$

The first is a **number** with a sign. If it's negative, the shadow points backward. The second is the **vector**.

**Example 1.** $\vec u = (4, 3)$ on $\vec v = (5, 0)$: $\frac{20}{5} = 4$. Of course, it's the $x$-component. 

**Example 2.** $\vec u = (4, 3)$ on $\vec v = (1, 2)$: $\frac{10}{\sqrt 5} = 4.47$. As a vector: $\frac{10}{5}(1, 2) = (2, 4)$. Its length's $\sqrt{20} = 4.47$. It fits.

The dot product is therefore: the shadow of one times the length of the other.

## Splitting an arrow

Every arrow can be split into one part along $\vec v$ and another one perpendicular to it:

$$
\vec u = \vec u_\parallel + \vec u_\perp \qquad \vec u_\perp = \vec u - \vec u_\parallel
$$

**Example 3.** From above: $\vec u_\perp = (4, 3) - (2, 4) = (2, -1)$. Check: $(2, -1) \cdot (1, 2) = 0$. 

**Example 4.** A box of 50 kg on a ramp that goes 4 m forward and 3 m up. Weight: $\vec F_g = (0, -490)$ N. Direction of the ramp: $\vec v = (4, 3)$, with the length 5. Along the ramp: $\frac{-1470}{5} = -294$ N. So 294 N pull it down. Perpendicular: $\sqrt{490^2 - 294^2} = 392$ N press on the ramp. No sine, no cosine, no question about which one is which.

![A box on a ramp with its weight drawn straight down, split into one part along the ramp and another part pressing into it.](/figures/rampsplit.svg)

## The quarter turn

$$
\vec v = (a, b) \quad\Rightarrow\quad \vec v_\perp = (-b, a) \text{ or } (b, -a)
$$

**Swap them, and change one sign.** Check: $a(-b) + b \cdot a = 0$. Always.

**Example 5.** Perpendicular to $(3, 7)$: $(-7, 3)$, $(7, -3)$, and every multiple. Of the length 1: $\frac{1}{\sqrt{58}}(-7, 3)$.

**Example 6.** A square $ABCD$ with $A(1, 2)$ and $B(5, 3)$: $\overrightarrow{AB} = (4, 1)$. Turned: $(-1, 4)$. $D = A + (-1, 4) = (0, 6)$, $C = B + (-1, 4) = (4, 7)$. In the other direction: $(2, -2)$ and $(6, -1)$.

**Example 7.** The perpendicular bisector of $A(2, 1)$ and $B(8, 5)$: through the midpoint $(5, 3)$, perpendicular to $(6, 4)$: $6(x - 5) + 4(y - 3) = 0$: $3x + 2y = 21$.

In general: the line $Ax + By + C = 0$ is perpendicular to $(A, B)$. The normal vector can be read off the equation directly. This is where many of the shortcuts to come are from.

## Areas

**Example 8.** The area of a parallelogram made by $\vec u$ and $\vec v$: base $|\vec v|$ times height $|\vec u_\perp|$. Turn $\vec v$ by 90° and take the shadow of $\vec u$ on it: $|u_1v_2 - u_2v_1|$. For $(4, 3)$ and $(1, 2)$: $|8 - 3| = 5$. And the triangle: 2.5.

**Example 9.** The triangle $A(1, 1)$, $B(6, 2)$, $C(3, 5)$: $\overrightarrow{AB} = (5, 1)$, $\overrightarrow{AC} = (2, 4)$: $\frac 12|20 - 2| = 9$. That's faster than any altitude.

If it comes out as zero, the three points are on a straight line.

## The foot of the altitude

**Example 10.** In this triangle, where does the altitude from $C$ meet the side $AB$? The shadow of $\overrightarrow{AC}$ on $\overrightarrow{AB}$: $\frac{10 + 4}{26}(5, 1) = \frac{7}{13}(5, 1) = (2.69, 0.54)$. So $H = A + (2.69, 0.54) = (3.69, 1.54)$. And the height's $|CH| = \sqrt{0.69^2 + 3.46^2} = 3.53$. Check: $\frac 12 \cdot \sqrt{26} \cdot 3.53 = 9$.

**Example 11.** Wind is blowing with $(10, -4)$ m/s, and a cyclist is riding in the direction $(-3, 4)$. The part of the wind along the way: $\frac{-30 - 16}{5} = -9.2$ m/s. It's negative: a headwind. Along $(3, -4)$, the same wind would push with 9.2. You always feel the shadow of the wind.

## Your turn

**What's the projection of $(6, 2)$ on the $y$-axis?** 2.

**What does a negative projection mean?** The shadow points against the direction of the other arrow.

**Name a vector perpendicular to $(5, -2)$.** $(2, 5)$.

**What's the area of the parallelogram from $(3, 0)$ and $(1, 4)$?** 12.

**How do you get the part of $\vec u$ that's perpendicular to $\vec v$?** Subtract the projection: $\vec u - \vec u_\parallel$.

## What to take away

The shadow of u on v is the dot product divided by the length of v. And to turn an arrow by 90 degrees, swap its coordinates and change one sign.
