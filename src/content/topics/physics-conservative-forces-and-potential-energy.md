---
title: "Conservative Forces and Potential Energy"
level: 4
subject: physics
unit: "E"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Some forces give back all the work you did against them. For those you can define a stored energy, and from its graph you can read where a body will stop."
---
You carry a stone up a hill. You arrive tired, and it seems that your work has disappeared. But let it roll, and it will return every joule. If you push a crate across a floor instead, and then push it back, nobody returns anything. The floor is a little warmer and that is all. What separates gravity from friction? The answer decides which forces can store energy.

## What is a conservative force?

A force is **conservative** if its work between two points doesn't depend on the path. It is the same as saying that its work along any **closed** path is zero:

$$
\oint \vec{F}\cdot d\vec{r} = 0
$$

| Conservative | Not conservative |
| --- | --- |
| gravity | friction |
| the force of a spring | air resistance |
| the electric force between charges at rest | the push of a motor or a hand |

**Check it for gravity.** You raise a book 1 m and lower it again. Gravity does $-mgh$ and then $+mgh$. In total, zero. For friction, you push it 1 m to the right and 1 m to the left. It does $-f$ and then again $-f$. The result is $-2f$, and that energy doesn't come back.

## What is potential energy?

For a conservative force, define a function $U$ of the position such that the work of the force is what $U$ **loses**:

$$
W_{\text{cons}} = -\Delta U = U_1 - U_2
$$

When a body falls, gravity does positive work and $U$ decreases. For a force along one axis, $U(x) = -\int F\,dx$. The constant of integration is free, so you choose where $U = 0$.

| Force | Potential energy | Usual zero |
| --- | --- | --- |
| weight, near the ground | $mgh$ | wherever you like |
| spring | $\frac{1}{2}kx^2$ | natural length |
| gravity, in general | $-G\dfrac{Mm}{r}$ | infinity |

### Why is the last one negative?

Because the zero is infinitely far away. To take a mass there you have to give it energy, so where it is now it must have less than zero. A negative energy only means that the body is trapped and in debt.

## How does energy conservation appear?

Join both ideas. The net work is $\Delta K$, and the work of the conservative forces is $-\Delta U$. If **only** conservative forces do work,

$$
\Delta K = -\Delta U \quad \Rightarrow \quad K_1 + U_1 = K_2 + U_2
$$

That is where the conservation of mechanical energy comes from. It isn't an additional law. It follows from Newton for these forces.

## How do you go from the energy to the force?

With a derivative:

$$
F_x = -\frac{dU}{dx}
$$

The force points toward where the potential energy goes **down**, as if the graph of $U$ were a landscape and the body a ball on it. Check: $U = \frac{1}{2}kx^2$ gives $F = -kx$, Hooke's law.

**Problem 1.** $U(x) = x^3 - 6x^2 + 9x$ J, with $x$ in meters. Find the points of equilibrium and classify them.

$F = -(3x^2 - 12x + 9) = 0$ at $x = 1$ and $x = 3$. $U'' = 6x - 12$: at $x = 1$ it is $-6$, a **maximum** of $U$, unstable equilibrium. At $x = 3$ it is $+6$, a **minimum**, stable equilibrium.

If you move the body a little away from the minimum, the force brings it back. From a maximum, it pushes it away.

## How do you read a graph of $U$?

Draw a horizontal line at the total energy $E$. At each point, the distance between the line and the curve is the kinetic energy, $K = E - U$. As $K$ can't be negative:

![A curve of potential energy with a valley and a hill. A horizontal line marks the total energy. It crosses the curve at the turning points, and between them the gap is the kinetic energy.](/figures/potential-well.svg)

- Where the line cuts the curve, $K = 0$. The body stops and turns back. Those are the **turning points**.
- Where the curve is above the line, the body can't go.
- At the bottom of the valley, the speed is greatest.

**Problem 2.** With the function of problem 1, a body of 2 kg is at rest at $x = 3.5$ m. Describe its motion. $U(3.5) = 42.875 - 73.5 + 31.5 = 0.875$ J. That is its total energy. It goes to the left, toward the valley at $x = 3$, where $U = 0$: $K = 0.875$ J and $v = 0.935$ m/s. The other turning point satisfies $U = 0.875$ on the left side: $x = 2.4$ m, approximately. It oscillates between 2.4 and 3.5 m.

With 4 J or more, it would jump over the hill at $x = 1$, where $U = 4$ J, and escape to the left.

Chemical bonds are described with a valley of this kind. Its bottom gives the distance between the atoms, and its depth the energy needed to separate them.

## Your turn

**How do you recognize a conservative force?** Its work doesn't depend on the path, only on the ends, so it is zero around any closed path.

**Why can't there be a potential energy of friction?** Its work depends on the length of the path and never comes back, so no function of the position can represent it.

**What sign does the work of gravity have when the potential energy increases?** Negative. The work of a conservative force is the opposite of the change in potential energy.

**What happens at the points where the line of total energy cuts the graph of $U$?** The kinetic energy is zero. The body stops there for an instant and turns back.

**How do you find the points of stable equilibrium with the function $U$?** They are its minima, where the derivative is zero and the second derivative is positive.

## What to take away

A force is conservative if its work depends only on the ends of the path. Then you can define a potential energy whose decrease is the work of the force, with the zero where you like. The force is minus its derivative, and pushes toward lower $U$. Minima are stable and maxima unstable. With a line for the total energy, the graph of $U$ shows where the body can move, where it turns and where it goes fastest.
