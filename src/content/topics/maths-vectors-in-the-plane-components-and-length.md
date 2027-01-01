---
title: "Vectors in the Plane: Components and Length"
level: 3
subject: maths
unit: "G"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "An arrow with a length and a direction can be written as two numbers. Learn to go back and forth between the arrow and its components."
---
"The treasure's 200 steps away." That's what it says on the map, and it's no help at all. You could be standing anywhere on a huge circle. Somebody has torn off the other half of the sentence, the half with the direction. Some things need both: how much, and which way. A wind, a push, a step. They're called vectors.

## The arrow and its two numbers

A **vector** $\vec v$ is an arrow. It has a **magnitude** (its length) and a **direction**. In a coordinate system, you describe it with its **components**: how far to the right, and how far up.

From $A(1, 2)$ to $B(5, 5)$: 

$$
\overrightarrow{AB} = (5 - 1, \; 5 - 2) = (4, 3)
$$

**End minus start.** A minus means left or down.

![An arrow from the point 1 2 to the point 5 5. Its horizontal part is 4 and its vertical part is 3.](/figures/comparrow.svg)

**Example 1.** From $P(3, -1)$ to $Q(-2, 6)$: $(-5, 7)$. Backward, from $Q$ to $P$: $(5, -7)$. That's the **opposite** vector.

**Example 2.** The same arrow can be drawn anywhere. $(4, 3)$ starting at $(0, 0)$ or at $(10, -2)$ is the same vector, since it has the same length and points the same way. If it starts at $(10, -2)$, it ends at $(14, 1)$. So: start plus vector gives the end.

## The length

The components are the legs of a right triangle:

$$
|\vec v| = \sqrt{v_x^2 + v_y^2}
$$

**Example 3.** $|(4, 3)| = 5$, and $|(-5, 7)| = \sqrt{74} \approx 8.60$. The signs don't matter for the length.

So the distance between two points is the length of the vector between them. That's the same old formula, with a new name.

## The angle

The direction's given by the angle with the positive x-axis, counterclockwise.

$$
\tan\alpha = \frac{v_y}{v_x}
$$

**Example 4.** $(4, 3)$: $\tan\alpha = 0.75$, $\alpha = 36.9°$.

**Example 5.** $(-4, 3)$: the calculator says $\tan^{-1}(-0.75) = -36.9°$. But the arrow points to the upper left! It's in the second quadrant, so you have to add 180°: 143.1°. **Always look at the signs first**, or make a sketch. The calculator can't tell $(-4, 3)$ from $(4, -3)$, because both have the same quotient.

| Components | Quadrant | Angle |
| --- | --- | --- |
| $(+, +)$ | I | $\tan^{-1}$ |
| $(-, +)$ | II | $\tan^{-1} + 180°$ |
| $(-, -)$ | III | $\tan^{-1} + 180°$ |
| $(+, -)$ | IV | $\tan^{-1} + 360°$ |

## From length and angle to components

That's the other way:

$$
v_x = |\vec v|\cos\alpha \qquad v_y = |\vec v|\sin\alpha
$$

**Example 6.** A plane flies 600 km in the direction 130° (measured from east, counterclockwise). $v_x = 600\cos 130° = -385.7$, $v_y = 600\sin 130° = 459.6$. So 386 km to the west and 460 km to the north. The signs come out right all by themselves.

Be careful with a compass. It starts in the north and turns **clockwise**. A course of 30° on the compass is 60° for us.

## Unit vectors

A vector with the length 1 is called a **unit vector**. It carries only a direction. You get one if you divide by the length.

**Example 7.** $\vec v = (4, 3)$: $\hat v = \left(\frac 45, \frac 35\right) = (0.8, 0.6)$. Look at it: that's $(\cos\alpha, \sin\alpha)$. Every unit vector's a point on the unit circle.

**Example 8.** The two most important ones are $\hat\imath = (1, 0)$ and $\hat\jmath = (0, 1)$. So $(4, 3) = 4\hat\imath + 3\hat\jmath$. It's the same thing, and physicists like to write it that way.

**Example 9.** Find a vector with the length 20 in the direction of $(5, -12)$. Its length's 13. So divide by 13 and multiply by 20: $\left(\frac{100}{13}, -\frac{240}{13}\right) \approx (7.69, -18.46)$.

**Example 10.** Two vectors are equal if **both** components are equal. So one equation with vectors is really two ordinary ones. If $(2a - 1, b) = (7, a + 3)$, then $2a - 1 = 7$, so $a = 4$, and $b = 7$.

Why don't we simply say "200 steps to the northeast"? You can. But try to add "200 steps to the northeast" and "150 steps to the south" in your head. With components, it's two little additions. That's the whole reason for them. An arrow's easy to imagine, and numbers are easy to calculate with. So you look at the arrow to understand a problem, then you go over to the components to solve it, and at the end, you go back to the arrow to say what it means. You'll do that with forces, velocities and electric fields for the rest of your life in science.

## Your turn

**How do you get the vector from $A$ to $B$?** End minus start: the coordinates of $B$ minus those of $A$.

**What's the length of $(-6, 8)$?** $\sqrt{36 + 64} = 10$.

**Are $(2, 1)$ drawn at the origin and $(2, 1)$ drawn at $(5, 5)$ different vectors?** No, it's the same vector. Only its length and direction count.

**In which quadrant does $(-3, -4)$ point?** The third, so its angle is between 180° and 270°.

**What does a unit vector tell you?** Only the direction. Its length is always 1.

## What to take away

End minus start gives the components, Pythagoras the length, and the tangent the angle, if you look at the quadrant. With cosine and sine, you go back.
