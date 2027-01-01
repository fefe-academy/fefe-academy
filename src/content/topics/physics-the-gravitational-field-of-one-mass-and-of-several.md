---
title: "The Gravitational Field of One Mass and of Several"
level: 5
subject: physics
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A planet changes the space around it, even where nothing is falling. Draw that field, calculate it with vectors and add the fields of several masses."
---
How does the Moon know that the Earth is there? There are 384,000 kilometers of emptiness between them, with no rope. The question tormented Newton himself, who wrote that action at a distance seemed absurd to him. The modern answer is the idea of a **field**. A mass changes the space around it, at every point. Another mass doesn't feel the first one directly. It feels the field at the place where it is.

## What is the gravitational field?

It is the force per unit of mass at each point:

$$
\vec{g} = \frac{\vec{F}}{m}
$$

in N/kg, which is the same as m/s². For a point mass $M$, or outside a sphere:

$$
\vec{g} = -G\frac{M}{r^2}\,\hat{r}
$$

The unit vector $\hat{r}$ goes from the mass to the point, and the minus sign makes the field point **toward** the mass.

**Field lines** show its direction. They enter the mass from all sides and never cross. Where they are closer together, the field is stronger.

## How do you add several fields?

Each mass creates its own field as if the others weren't there. The total is the **vector** sum:

$$
\vec{g} = \vec{g}_1 + \vec{g}_2 + \dots
$$

This is the **principle of superposition**. Remember that you add arrows, not numbers.

**Problem 1. On a line.** Two masses of 200 kg and 800 kg are 6 m apart. At what point is the field zero?

It must lie **between** them, where the two fields have opposite directions. At a distance $x$ from the small one:

$$
\frac{200}{x^2} = \frac{800}{(6 - x)^2} \quad \Rightarrow \quad \frac{6 - x}{x} = 2 \quad \Rightarrow \quad x = 2 \text{ m}
$$

The point is closer to the small mass. Outside the segment, both fields point the same way and can't cancel.

**Problem 2. In a plane.** $m_1 = 5$ kg is at (0, 0) and $m_2 = 8$ kg at (4, 0), in meters. Find the field at $P(0, 3)$.

![Two masses on the x-axis and a point P above the first. From P one arrow points straight down to the first mass and another points diagonally to the second. A third arrow is their sum.](/figures/two-masses.svg)

**Field of $m_1$.** $P$ is 3 m above it. The field points down: $\vec{g}_1 = -G\frac{5}{9}\,\hat{\jmath} = -0.556G\,\hat{\jmath}$.

**Field of $m_2$.** The distance is $\sqrt{4^2 + 3^2} = 5$ m. Its size is $G\frac{8}{25} = 0.32G$. The direction goes from $P$ to $m_2$: $(4, -3)$, and as a unit vector, $(0.8, -0.6)$. So $\vec{g}_2 = 0.32G(0.8\,\hat{\imath} - 0.6\,\hat{\jmath}) = G(0.256\,\hat{\imath} - 0.192\,\hat{\jmath})$.

**Sum.** $\vec{g} = G(0.256\,\hat{\imath} - 0.748\,\hat{\jmath}) = (1.71\,\hat{\imath} - 4.99\,\hat{\jmath}) \times 10^{-11}$ N/kg. Its size is $5.27 \times 10^{-11}$ N/kg.

If you now put a mass of 2 kg at $P$, the force on it is $\vec{F} = 2\vec{g}$. You calculate the field once and use it for any mass.

### How do you save work with the vectors?

Use this form, which does the unit vector and the square at the same time. If $\vec{r}$ goes from the mass to the point,

$$
\vec{g} = -G\frac{M}{r^3}\,\vec{r}
$$

For $m_2$: $\vec{r} = (-4, 3)$, $r^3 = 125$. $-\frac{8}{125}(-4, 3) = (0.256, -0.192)$. No angles.

## When does symmetry help?

**Problem 3.** Four equal masses $M$ are at the corners of a square with side $a$. At the center, each field is canceled by that of the opposite corner. Zero, without calculating.

If you remove **one** of them, the field at the center is that of the opposite mass, now alone. The distance is half of the diagonal, $\frac{a}{\sqrt{2}}$: $g = \frac{GM}{a^2/2} = \frac{2GM}{a^2}$, toward the mass opposite the empty corner.

**Problem 4. On the axis.** Two equal masses $M$ are at $(\pm a, 0)$. At $(0, y)$ the horizontal parts cancel and the vertical ones add up:

$$
g = \frac{2GM\,y}{(a^2 + y^2)^{3/2}}
$$

At $y = 0$ it is zero, and very far away it is also zero. In between it has a maximum, at $y = \frac{a}{\sqrt{2}}$, which you can find with a derivative.

## What about inside a planet?

Only the mass that is **closer to the center** than you counts. For uniform density, that mass is $M\frac{r^3}{R^3}$, and

$$
g = g_0\frac{r}{R}
$$

It grows in a straight line from zero at the center up to the surface, and from there it decreases as $\frac{1}{r^2}$. At the center of the Earth you wouldn't weigh anything, with all the planet pulling equally in every direction.

## Your turn

**What does the gravitational field at a point represent?** The force that would act on each kilogram placed there. It exists even if there is no mass at that point.

**In what direction does the field of a mass point?** Toward the mass, from every side. The minus sign in the formula says so.

**Where can the field of two masses be zero?** On the segment between them, closer to the smaller one, where both fields have opposite directions and equal size.

**Why can't you add the sizes of two fields?** They are vectors. You have to add them by components, unless they point along the same line.

**What is the gravitational field at the center of a planet?** Zero. The mass around it pulls equally in all directions, and the pulls cancel.

## What to take away

A mass creates a field $\vec{g} = -GM\hat{r}/r^2$ at every point, and another mass $m$ placed there feels $m\vec{g}$. With several masses, add the fields as vectors, by components, with the form $-GM\vec{r}/r^3$ to avoid angles. Look for symmetries first. The field is zero between two masses at a point nearer to the smaller. Inside a uniform planet it grows with the distance to the center.
