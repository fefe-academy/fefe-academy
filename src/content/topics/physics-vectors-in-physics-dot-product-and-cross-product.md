---
title: "Vectors in Physics: Dot Product and Cross Product"
level: 4
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "There are two ways to multiply arrows. One gives a number and tells you how much they agree, the other gives a new arrow and tells you how much they turn."
---
On October 16, 1843, William Rowan Hamilton was walking along a canal in Dublin with his wife. He had been trying for years to multiply arrows in space, and every morning his sons asked him at breakfast whether he could do it yet. No, he had to say, he could only add them. That day, on a bridge, it came to him. He was so afraid of forgetting it that he took out a knife and cut the formula into the stone. Two products came out of it, and the whole of physics uses them.

## Why two products?

Because physics asks two different questions about a pair of arrows.

- You pull a sled with a rope at an angle. **How much** of your pull helps the motion? The answer is a number, and it's largest when the two arrows point the same way.
- You push on a wrench. **How strongly does it turn**, and around which axis? That answer needs a direction too, and it's largest when the two arrows are at right angles.

The first is the **dot product** and the second is the **cross product**. In both cases you start with components, so let's settle the notation: $\vec{a} = (a_x, a_y, a_z)$, and the magnitude is $a = \sqrt{a_x^2 + a_y^2 + a_z^2}$.

## The dot product: how much they agree

$$
\vec{a}\cdot\vec{b} = ab\cos\theta = a_xb_x + a_yb_y + a_zb_z
$$

The two forms say the same thing. The one with the cosine shows the meaning: $b\cos\theta$ is the shadow of $\vec{b}$ on the line of $\vec{a}$. The one with the components is the one you calculate with. Together they give you something that neither has alone, the angle.

![Two arrows from the same point. A dashed line drops from the tip of b at right angles onto the line of a, and the shadow it marks has the length b times the cosine of the angle.](/figures/dot-shadow.svg)

**Example 1.** A force $\vec{F} = (30, 40, 0)$ N acts on a box that moves by $\vec{d} = (5.0, 0, 0)$ m. The work is

$$
W = \vec{F}\cdot\vec{d} = 30 \times 5.0 + 40 \times 0 = 150 \text{ J}
$$

The 40 N that point up do no work at all. Nobody had to look for an angle.

**Example 2.** What is the angle between $\vec{a} = (1, 2, 2)$ and $\vec{b} = (2, -2, 1)$?

$$
\vec{a}\cdot\vec{b} = 2 - 4 + 2 = 0
$$

It's zero, so they're perpendicular. It's the fastest test there is: if neither arrow is zero and the product is, they meet at a right angle.

The **sign** has a meaning as well. If the product is positive, the angle is below 90°, and the force helps. If it's negative, the force works against the motion, as friction does.

## The cross product: how much they turn

The result of $\vec{a}\times\vec{b}$ is a vector. Its magnitude is

$$
|\vec{a}\times\vec{b}| = ab\sin\theta
$$

and its direction is perpendicular to both. Of the two possible directions, the **right-hand rule** chooses: point the fingers along $\vec{a}$, curl them toward $\vec{b}$, and the thumb shows the product.

With components you use a determinant:

$$
\vec{a}\times\vec{b} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ a_x & a_y & a_z \\ b_x & b_y & b_z \end{vmatrix} = (a_yb_z - a_zb_y)\,\vec{i} + (a_zb_x - a_xb_z)\,\vec{j} + (a_xb_y - a_yb_x)\,\vec{k}
$$

![Two arrows a and b in a horizontal plane span a shaded parallelogram. The product a cross b stands straight up from the plane, and a curved arrow shows the turn from a to b.](/figures/cross-right-hand.svg)

**Example 3.** You push on a wrench at the point $\vec{r} = (0.20, 0.10, 0)$ m with a force $\vec{F} = (-15, 40, 0)$ N. The torque is $\vec{r}\times\vec{F}$. Both lie in the plane of the page, so only the last component survives:

$$
\tau_z = 0.20 \times 40 - 0.10 \times (-15) = 8.0 + 1.5 = 9.5 \text{ N·m}
$$

It's positive, so the torque points out of the page, and the wrench turns counterclockwise.

## Does the order matter?

In the dot product it doesn't. In the cross product it does: $\vec{b}\times\vec{a} = -\vec{a}\times\vec{b}$. Turning from $\vec{b}$ to $\vec{a}$ is the opposite turn, so the thumb points the other way. That's the most common mistake with this product, together with a wrong sign in the middle component.

There's a way to check your result that takes ten seconds. The product has to be perpendicular to both arrows, so multiply it with each of them using the dot product. You should get zero twice.

**Example 4.** For $\vec{a} = (2, 1, 0)$ and $\vec{b} = (1, 3, 2)$:

$$
\vec{a}\times\vec{b} = (1\times 2 - 0\times 3,\; 0\times 1 - 2\times 2,\; 2\times 3 - 1\times 1) = (2, -4, 5)
$$

Check: $(2,-4,5)\cdot(2,1,0) = 4 - 4 + 0 = 0$, and $(2,-4,5)\cdot(1,3,2) = 2 - 12 + 10 = 0$. It's right.

## Where will you meet them?

| Quantity | Product | Largest when the arrows are |
|---|---|---|
| work | $W = \vec{F}\cdot\vec{d}$ | parallel |
| power | $P = \vec{F}\cdot\vec{v}$ | parallel |
| torque | $\vec{\tau} = \vec{r}\times\vec{F}$ | perpendicular |
| angular momentum | $\vec{L} = \vec{r}\times\vec{p}$ | perpendicular |
| magnetic force | $\vec{F} = q\,\vec{v}\times\vec{B}$ | perpendicular |

## Your turn

**What kind of thing does each product give?** The dot product gives a number. The cross product gives a vector perpendicular to both.

**Two arrows that aren't zero have a dot product of zero. What do you know?** They're perpendicular.

**And if their cross product is zero?** They're parallel or point in opposite directions, because the sine of the angle is zero.

**What's $\vec{b}\times\vec{a}$ if $\vec{a}\times\vec{b} = (2, -4, 5)$?** $(-2, 4, -5)$. Changing the order changes the sign.

**How can you check a cross product quickly?** Multiply the result with each of the two arrows using the dot product. Both must give zero.

## What to take away

The dot product $ab\cos\theta$ is a number that says how much two arrows agree, and you calculate it by multiplying the components in pairs and adding. The cross product has the magnitude $ab\sin\theta$ and is perpendicular to both, in the direction of the right-hand rule. Work and power use the first. Torque, angular momentum and the magnetic force use the second, and there the order matters.
