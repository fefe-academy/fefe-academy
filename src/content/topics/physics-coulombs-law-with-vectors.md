---
title: "Coulomb's Law with Vectors"
level: 5
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Charges push and pull like masses, but with two signs and an enormous constant. Add the forces of several charges in a plane without losing a sign."
---
Rub a balloon on your sweater and it will stick to the wall. The whole Earth is pulling it down with its $6 \times 10^{24}$ kilograms, and a handful of electrons that you have moved with your arm is winning. The electric force is monstrously stronger than gravity. We don't notice it because matter carries almost exactly as much positive charge as negative, and they hide each other.

## What does the law say?

Two point charges attract or repel each other along the line that joins them:

$$
F = k\frac{|q_1q_2|}{r^2}
$$

with $k = 9 \times 10^9$ N·m²/C². Equal signs **repel** and opposite signs **attract**.

The coulomb is a very large unit. In exercises you will find microcoulombs, $1\ \mu\text{C} = 10^{-6}$ C, and nanocoulombs, $1 \text{ nC} = 10^{-9}$ C. The charge of the electron is $-1.6 \times 10^{-19}$ C.

**Problem 1. How much stronger?** In a hydrogen atom, the electron and the proton are $5.3 \times 10^{-11}$ m apart.

$F_e = 9 \times 10^9 \times \frac{(1.6 \times 10^{-19})^2}{(5.3 \times 10^{-11})^2} = 8.2 \times 10^{-8}$ N, and $F_g = 6.67 \times 10^{-11} \times \frac{9.1 \times 10^{-31} \times 1.67 \times 10^{-27}}{(5.3 \times 10^{-11})^2} = 3.6 \times 10^{-47}$ N.

The ratio is $2 \times 10^{39}$. In atoms, forget about gravity.

## How do you write it with vectors?

$$
\vec{F}_{12} = k\frac{q_1q_2}{r^3}\,\vec{r}_{12}
$$

where $\vec{r}_{12}$ goes from charge 1 to charge 2. Put in the charges **with their signs**. If the product is positive, the force has the direction of $\vec{r}_{12}$, away from charge 1. If it is negative, it points toward it. The formula takes care of the direction.

There are two safe ways of working. Use one or the other, but don't mix them.

- **With signs:** the vector formula, and trust it.
- **With the drawing:** calculate the size with $|q_1q_2|$, and draw the direction by attraction or repulsion.

## What if there are several charges?

Superposition. Calculate the force of each on the one you are interested in and add the vectors.

**Problem 2.** $q_1 = +4\ \mu$C at (0, 0), $q_2 = -6\ \mu$C at (3, 0) and $q_3 = +2\ \mu$C at (0, 4), in meters. Find the force on $q_3$.

![Three charges on the axes. On the third one an arrow points up, the push of the first, and another points diagonally toward the second, its pull. Their sum is a third arrow.](/figures/three-charges.svg)

**From $q_1$.** $\vec{r} = (0, 4)$, $r = 4$. $\vec{F} = 9 \times 10^9 \times \frac{8 \times 10^{-12}}{64}(0, 4) = (0, 4.5) \times 10^{-3}$ N. It pushes up.

**From $q_2$.** $\vec{r} = (0 - 3, 4 - 0) = (-3, 4)$, $r = 5$. $\vec{F} = 9 \times 10^9 \times \frac{-12 \times 10^{-12}}{125}(-3, 4) = -8.64 \times 10^{-4}(-3, 4) = (2.59, -3.46) \times 10^{-3}$ N. It pulls down and to the right, toward $q_2$. Good.

**Sum.** $\vec{F} = (2.59\,\hat{\imath} + 1.04\,\hat{\jmath}) \times 10^{-3}$ N, with a size of $2.79 \times 10^{-3}$ N at 21.9° above the x-axis.

## Where is a charge in equilibrium?

**Problem 3.** $+9\ \mu$C and $+4\ \mu$C are 1 m apart. Where can you put a third charge so that it feels no force?

Between them, where both push in opposite directions. $\frac{9}{x^2} = \frac{4}{(1 - x)^2}$: $\frac{3}{x} = \frac{2}{1 - x}$, $x = 0.6$ m from the large one. The value and the sign of the third charge don't matter.

And if the second were $-4\ \mu$C? Between them, both forces would point the same way. The point has to be **outside**, on the side of the **smaller** charge: $\frac{9}{(1 + d)^2} = \frac{4}{d^2}$, $3d = 2(1 + d)$, $d = 2$ m beyond the negative one.

## How do you combine it with mechanics?

**Problem 4.** Two equal balls of 5 g hang from the same point by strings of 30 cm. When both get the same charge, they separate until each string makes 15° with the vertical. What is the charge?

On each ball: weight, tension and electric force. $T\cos 15° = mg$ and $T\sin 15° = F_e$, so $F_e = mg\tan 15° = 0.049 \times 0.268 = 0.0131$ N.

The distance is $r = 2 \times 0.3\sin 15° = 0.155$ m. $q = r\sqrt{\frac{F_e}{k}} = 0.155\sqrt{\frac{0.0131}{9 \times 10^9}} = 1.87 \times 10^{-7}$ C = 0.19 μC. That is about $10^{12}$ electrons, a tiny fraction of those in the ball.

## Your turn

**In what direction is the force between two charges with opposite signs?** Along the line that joins them, each one toward the other, because they attract.

**What happens to the electric force if both charges double and so does the distance?** It stays the same. The product becomes four times as large, and so does the square of the distance.

**In the vector formula, what does a negative product $q_1q_2$ mean?** The force points opposite to the vector that goes from the first to the second, so it is an attraction.

**Two charges have different signs. Where is a third charge in equilibrium?** On the line that joins them but outside, on the side of the charge with the smaller size.

**Why don't we notice the electric force of the objects around us?** They have equal amounts of positive and negative charge, and the attractions and repulsions cancel almost perfectly.

## What to take away

Coulomb's law looks like that of gravity, with charges instead of masses, two signs and a huge constant. Use the vector form with the signs of the charges, or the sizes and a drawing, but not a mixture. With several charges, add the forces by components. A charge between two others of equal sign can be in equilibrium. If they have opposite signs, the point lies outside, near the smaller one.
