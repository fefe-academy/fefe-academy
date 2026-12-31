---
title: "Work Done by Constant and Changing Forces"
level: 4
subject: physics
unit: "E"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "From a dot product to an integral. Calculate the work of any force, the constant ones and those that change as you move."
---
You stretch a spring. The first centimeter costs nothing, and the last one makes your arm tremble. What force do you put in the formula of work, the first, the last or some in between? When a force changes along the way, multiplying is no longer enough. You have to add up many small pieces, each with its own force. And adding many small pieces is something you already know how to do.

## What is the work of a constant force?

It is the dot product of the force and the displacement:

$$
W = \vec{F}\cdot\Delta\vec{r} = F\,\Delta r\cos\theta = F_x\Delta x + F_y\Delta y
$$

If you have the angle, use the cosine. If you have the components, multiply and add them.

**Problem 1.** $\vec{F} = 5\,\hat{\imath} - 2\,\hat{\jmath}$ N moves an object from (1, 1) to (4, 6) m. $\Delta\vec{r} = (3, 5)$. $W = 15 - 10 = 5$ J.

The sign says whether the force helps or hinders. A perpendicular force does no work, and that is why the normal force, the tension of a pendulum and the force that keeps a satellite in a circular orbit don't appear in the energy balance.

**Problem 2. Several forces.** A box of 15 kg goes 4 m up a slope of 25°, pulled by a rope parallel to the slope with 110 N. $\mu_k = 0.2$. Find the work of each force.

| Force | Work (J) |
| --- | --- |
| rope | $110 \times 4 = 440$ |
| gravity | $-147 \times 4\sin 25° = -248.5$ |
| normal | 0 |
| friction | $-0.2 \times 147\cos 25° \times 4 = -106.6$ |
| **total** | 84.9 |

For gravity you can use $-mg\,\Delta h$ directly, without thinking about angles.

## What if the force changes?

Divide the path into tiny steps $dx$. In each one the force is almost constant, and the work is $F\,dx$. Add them all:

$$
W = \int_{x_1}^{x_2} F(x)\,dx
$$

It is the **area** under the graph of $F$ against $x$. If the graph is made of straight lines, you don't need an integral. Triangles and rectangles are enough. Areas below the axis are negative.

![A curve of force against position with the area under it divided into thin rectangles, each one a small amount of work.](/figures/work-variable.svg)

**Problem 3. From a graph.** The force on a cart of 2 kg rises from 0 to 12 N in the first 3 m, stays constant for 4 m and drops to −6 N in a straight line in the next 3 m. Find the total work.

First: $\frac{3 \times 12}{2} = 18$. Second: $48$. The third crosses zero after 2 m: $\frac{2 \times 12}{2} - \frac{1 \times 6}{2} = 12 - 3 = 9$. Total: 75 J.

**Problem 4. With a formula.** $F = 6x - x^2$ N, from $x = 0$ to $x = 3$ m: $W = \left[3x^2 - \frac{x^3}{3}\right]_0^3 = 27 - 9 = 18$ J.

## How much work does a spring take?

To stretch it slowly from $x_1$ to $x_2$, you pull with $F = kx$:

$$
W_{\text{you}} = \int_{x_1}^{x_2} kx\,dx = \frac{1}{2}k\left(x_2^2 - x_1^2\right)
$$

**Problem 5.** $k = 500$ N/m. From 0 to 10 cm: 2.5 J. From 10 to 20 cm: $250(0.04 - 0.01) = 7.5$ J. The second stretch costs three times as much as the first.

A frequent mistake is to calculate $\frac{1}{2}k(x_2 - x_1)^2$, which would give 2.5 J for both.

## What about gravity far from the ground?

Far away, $F = G\frac{Mm}{r^2}$ changes with the distance. The work that you do to take a mass from $r_1$ to $r_2$ is

$$
W = \int_{r_1}^{r_2} G\frac{Mm}{r^2}\,dr = GMm\left(\frac{1}{r_1} - \frac{1}{r_2}\right)
$$

**Problem 6.** How much work takes 1 kg from the ground to infinity? With $r_2 \to \infty$: $W = \frac{GM}{R} = gR = 9.8 \times 6.37 \times 10^6 = 6.2 \times 10^7$ J. It is finite, although the distance isn't. That is the energy in about two liters of gasoline. Leaving the Earth isn't expensive because of gravity, but because the rocket has to carry its fuel as well.

### Does the path matter?

For gravity and for springs, it doesn't. Only the two ends count. For friction it does, because $W = -f_k \times (\text{length of the path})$. That difference separates forces into two families, and it opens the door to potential energy.

## Your turn

**How do you calculate the work if you know the components of the force and of the displacement?** Multiply the components of the same axis and add the products, as in any dot product.

**What does the area under a graph of force against position represent?** The work done by that force. The parts below the axis count as negative work.

**Why does it cost more to stretch a spring from 10 to 20 cm than from 0 to 10 cm?** The force grows with the stretch, so during the second part you pull harder all the time.

**How much work does gravity do when an object goes around and returns to its starting point?** None in total. What it takes away on the way up it gives back on the way down.

**How much work does friction do on that same closed path?** A negative amount equal to the friction times the whole length of the path, because it always opposes the motion.

## What to take away

The work of a constant force is a dot product, $F\Delta r\cos\theta$. If the force changes, integrate it along the path, or measure the area under its graph. For a spring, the work goes with the difference of the squares. For gravity far from the ground, with the difference of the inverses of the distance. The work of gravity and springs depends only on the ends, and that of friction on the whole path.
