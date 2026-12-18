---
title: "The Coordinates of a Vector and the Components"
level: 4
subject: maths
unit: "A"
order: 2
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "Every vector can be written as a column of numbers, and that form is what makes vectors easy to add, subtract and put into a computer."
---
How do you calculate with a vector instead of drawing it? The arrow picture of a vector is beautiful and it is also useless if you want to calculate with it, and the working form of a vector is a **column of components**, the numbers that say how far it goes along each direction, and in two dimensions that is just a pair $(a, b)$.

The reason this form wins is that it makes the geometry into arithmetic. Adding two vectors becomes adding the numbers, and the angle between two vectors becomes a dot product, and a whole physics problem becomes arithmetic you can check.

## What are position vectors and free vectors?

A **position vector** is the arrow from the origin to a point, and it is written as the coordinates of the point: the point $(3, 4)$ has position vector $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$.

The important idea is that a vector does not care where it starts. The arrow from $(1, 1)$ to $(3, 5)$ is the same vector as the arrow from $(5, 5)$ to $(7, 9)$, because both are the displacement 2 right and 4 up, and that is what makes vectors **free vectors**, and it is why you can move one to the origin without changing anything.

### How do you find the vector between two points?

The vector from $A = (1, 2)$ to $B = (5, 9)$ is found by subtracting the coordinates of $A$ from those of $B$, component by component:

$$
\overrightarrow{AB} = (5 - 1,\\; 9 - 2) = (4, 7)
$$

The rule is that you always go from the second-named point to the first-named one, so $\overrightarrow{BA} = (-4, -7)$.

## What are magnitude, direction and unit vectors?

The **magnitude** of a vector $\mathbf{v} = (v_1, v_2, v_3)$ is:

$$
|\mathbf{v}| = \sqrt{v_1^2 + v_2^2 + v_3^2}
$$

The **direction** is given by the **direction cosines**, the cosines of the angles the vector makes with each of the coordinate axes, and those are just the components divided by the magnitude:

$$
\cos\alpha = \frac{v_1}{|\mathbf{v}|}, \qquad \cos\beta = \frac{v_2}{|\mathbf{v}|}, \qquad \cos\gamma = \frac{v_3}{|\mathbf{v}|}
$$

A **unit vector** is one whose magnitude is 1, and it is written with a hat, $\hat{\mathbf{v}}$, and it is obtained by dividing by the magnitude.

### How do you calculate a unit vector and direction?

The vector is $\mathbf{v} = (3, 4)$. The magnitude is 5, and the unit vector is $\hat{\mathbf{v}} = (3/5, 4/5) = (0.6, 0.8)$. The direction cosines are 0.6 and 0.8, and the angle from the horizontal is $\arctan(4/3) = 53.1$ degrees.

The check is Pythagoras in the unit vector itself: $0.6^2 + 0.8^2 = 0.36 + 0.64 = 1$, which must hold because the magnitude of a unit vector is 1.

## How do you resolve a vector into components?

The operation that connects the picture to the numbers is called **resolution**, and it is the reverse of adding. To resolve a vector of magnitude $r$ at angle $\theta$ to the horizontal into components you multiply:

$$
v_x = r\cos\theta, \qquad v_y = r\sin\theta
$$

### How do you resolve a force into components?

A boat is towed by a rope of length 30 m making an angle of 25 degrees with the direction of the boat's heading. The forward pull is $30\cos 25^\circ = 27.2$ N and the sideways pull is $30\sin 25^\circ = 12.7$ N.

## What are the components of the dot product?

Once everything is in components the dot product becomes pure arithmetic, and it is worth seeing that the geometric version is a consequence rather than a separate fact.

The dot product of $\mathbf{a}$ and $\mathbf{b}$ is the sum of the products of corresponding components, and the projection of $\mathbf{a}$ onto $\mathbf{b}$ is $\frac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{b}|}$, and that is the component of $\mathbf{a}$ that lies along $\mathbf{b}$.

### How do you calculate the projection of a vector?

$\mathbf{a} = (3, 4)$ and $\mathbf{b} = (1, 0)$. The dot product is 3, and the magnitude of $\mathbf{b}$ is 1, so the projection of $\mathbf{a}$ onto $\mathbf{b}$ is 3. That is right, because $\mathbf{b}$ points along the horizontal axis and the horizontal component of $\mathbf{a}$ is exactly 3.

## How do you add and subtract in components?

Because the components are just numbers, the arithmetic of vectors is the arithmetic of numbers with an extra step. To add $\mathbf{a} = (a_1, a_2)$ and $\mathbf{b} = (b_1, b_2)$ you add the first components to each other and the second components to each other, and to subtract you subtract them, and to scale by a number $k$ you multiply every component by $k$.

### How do you calculate vector addition and subtraction?

$\mathbf{a} = (5, -2)$ and $\mathbf{b} = (-1, 4)$. The sum is $(5 - 1, -2 + 4) = (4, 2)$ and the difference is $(5 + 1, -2 - 4) = (6, -6)$. The magnitudes are $\sqrt{20} = 4.47$ and $\sqrt{72} = 8.49$.

## How do vectors relate to triangle geometry?

A triangle's sides are vectors, and that is how the cosine rule is really proved. If you walk from $A$ to $B$ and then from $B$ to $C$, the vector from $A$ to $C$ is the sum $\overrightarrow{AB} + \overrightarrow{BC}$, and squaring its length and using the dot product gives the cosine rule directly.

### How do you obtain the cosine rule from vectors?

The two sides of a triangle are $\mathbf{a}$ and $\mathbf{b}$, of lengths 3 and 4, and they meet at an angle of 60 degrees. The third side is the vector difference, because walking along one side and then back along the other leaves you displaced by $\mathbf{a} - \mathbf{b}$, and so:

$$
|\mathbf{a} - \mathbf{b}|^2 = |\mathbf{a}|^2 + |\mathbf{b}|^2 - 2\mathbf{a}\cdot\mathbf{b} = 9 + 16 - 2(3)(4)\cos 60^\circ = 25 - 12 = 13
$$

The third side is $\sqrt{13} = 3.61$, and the cosine rule says exactly the same thing, because $c^2 = a^2 + b^2 - 2ab\cos C$. The cosine rule is nothing more than the dot product written in terms of lengths and an angle.

## How are vectors used in the sciences?

In physics a velocity is a vector, and the formula for the velocity of a projectile at an angle resolves into a horizontal part that never changes and a vertical part that does. In electricity the field at a point is a vector, and the electric field of a point charge points away from the charge and falls off as the inverse square of the distance.

In biology the velocity of blood flow down a narrowing artery increases as the area shrinks, because the flow rate is conserved, and that is a statement about the components of a velocity vector.

In astronomy a velocity vector in space is described by its components along three perpendicular axes, and the **radial velocity** is the component along the line of sight, and it is what produces the Doppler shift that lets us measure how fast a galaxy is moving away from us.

## Your turn

**What is the vector from $(2, 3)$ to $(7, 1)$?** It is $(7 - 2, 1 - 3) = (5, -2)$.

**Find the magnitude of the vector $(2, 3, 6)$.** It is $\sqrt{4 + 9 + 36} = \sqrt{49} = 7$.

**What is the unit vector in the direction of $(3, 4)$?** It is $(0.6, 0.8)$, because the magnitude is 5.

**A vector of magnitude 10 points 60 degrees above the horizontal. What are its components?** The horizontal is $10\cos 60^\circ = 5.0$ and the vertical is $10\sin 60^\circ = 8.7$.

**What is the projection of $(2, 3)$ onto $(1, 1)$?** The dot product is 5 and the magnitude of $(1,1)$ is $\sqrt{2}$, so the projection is $\frac{5}{\sqrt{2}} = 3.54$.

## What to take away

A vector in components is a list of numbers, one for each direction, and it does not care where the arrow is drawn. The magnitude is the square root of the sum of the squares of the components, and a unit vector is the vector divided by its own magnitude. Resolving a vector into components and adding vectors back up are the two moves that connect the geometry to the arithmetic.
