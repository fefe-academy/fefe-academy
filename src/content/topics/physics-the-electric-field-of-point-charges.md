---
title: "The Electric Field of Point Charges"
level: 5
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A charge fills the space around it with something you can't see and can draw. Calculate the field at a point, add several and read their lines."
---
Walk past an old television or comb your hair on a dry day, and the hairs on your arm stand on end before touching anything. Something is already there, in the air, waiting for a charge to act on. Michael Faraday imagined it as lines that filled space. He had almost no mathematics, but his drawings turned out to be one of the deepest ideas in physics.

## What is the electric field?

The force per unit of **positive** charge at each point:

$$
\vec{E} = \frac{\vec{F}}{q}
$$

in N/C. A point charge $Q$ creates

$$
\vec{E} = k\frac{Q}{r^2}\,\hat{r}
$$

It points **away** from positive charges and **toward** negative ones. Once you know $\vec{E}$, the force on any charge $q$ is $\vec{F} = q\vec{E}$. A positive one goes along the field and a negative one goes against it.

There are two different charges in this story: $Q$, which **creates** the field, and $q$, which **feels** it. Don't mix them up.

**Problem 1.** What is the field 30 cm from a charge of $-5$ nC? And the force on an electron there? $E = 9 \times 10^9 \times \frac{5 \times 10^{-9}}{0.09} = 500$ N/C, toward the charge. The electron is pushed the other way, outward, with $1.6 \times 10^{-19} \times 500 = 8 \times 10^{-17}$ N.

## How do you add fields?

As vectors, by components, with $\vec{E} = k\frac{Q}{r^3}\vec{r}$.

**Problem 2.** $Q_1 = +6$ nC at (0, 0) and $Q_2 = -8$ nC at (8, 0), in centimeters. Find the field at $P(0, 6)$ cm.

**$Q_1$:** 6 cm below $P$. $E_1 = 9 \times 10^9 \times \frac{6 \times 10^{-9}}{0.0036} = 15{,}000$ N/C, upward.

**$Q_2$:** $\vec{r} = (-0.08, 0.06)$, $r = 0.10$ m. $\vec{E}_2 = 9 \times 10^9 \times \frac{-8 \times 10^{-9}}{10^{-3}}(-0.08, 0.06) = -72{,}000(-0.08, 0.06) = (5{,}760, -4{,}320)$ N/C.

**Sum:** $\vec{E} = 5{,}760\,\hat{\imath} + 10{,}680\,\hat{\jmath}$ N/C, with a size of 12,130 N/C at 61.7°.

If a charge of $-2$ nC is placed at $P$: $\vec{F} = -2 \times 10^{-9}\vec{E} = (-1.15\,\hat{\imath} - 2.14\,\hat{\jmath}) \times 10^{-5}$ N.

## How do you read field lines?

- They leave positive charges and enter negative ones, or go to infinity.
- The field is **tangent** to them.
- Where they are close together, the field is strong.
- They never cross. At a crossing the field would have two directions.
- The number of lines is proportional to the charge.

![Two drawings of field lines. On the left, a positive and a negative charge, with lines that go from one to the other. On the right, two positive charges, whose lines avoid each other and leave an empty point halfway.](/figures/field-lines.svg)

A line isn't the path of a charge. A particle released from rest **starts** along it, but if the line curves, its speed takes it off.

## What about a dipole?

Two charges $+q$ and $-q$ separated by a distance $d$ form a **dipole**. A water molecule is one.

**Problem 3.** Find the field of a dipole at a point on the perpendicular bisector, at a distance $y$ from the center.

The two fields have the same size, $\frac{kq}{y^2 + d^2/4}$. The vertical parts cancel, and the horizontal ones add up:

$$
E = \frac{kqd}{\left(y^2 + \frac{d^2}{4}\right)^{3/2}} \approx \frac{kqd}{y^3} \quad \text{for } y \gg d
$$

Far away it falls with the **cube** of the distance, faster than that of a single charge, because the two charges almost hide each other.

## What happens inside a conductor?

In a metal the charges can move. If there were a field inside, they would move until they canceled it. So **in equilibrium the field inside a conductor is zero**, and any extra charge lies on its **surface**. Outside, the field leaves perpendicular to the surface, and it is strongest at the points. That is why lightning rods are pointed, and why you are safe in a car during a storm: its metal body is a Faraday cage.

**Problem 4. Where is the field zero?** $+2$ nC at $x = 0$ and $-8$ nC at $x = 30$ cm. Outside, on the side of the small one: $\frac{2}{d^2} = \frac{8}{(30 + d)^2}$, $30 + d = 2d$, $d = 30$ cm to the left. Between them it is never zero.

**Problem 5. Floating.** A droplet of oil of $3.2 \times 10^{-15}$ kg floats at rest in a vertical field of $9.8 \times 10^4$ N/C. $q = \frac{mg}{E} = 3.2 \times 10^{-19}$ C, two electrons. In this way Robert Millikan found that charge comes in whole units. He never found half of one.

## Your turn

**In what direction does the field of a negative charge point?** Toward the charge, from every point around it.

**An electron is in a field that points to the right. Which way is it pushed?** To the left, because its charge is negative and the force is opposite to the field.

**Why can't two field lines cross?** At the crossing the field would have two different directions, and at each point there is only one.

**What is the field inside a metal in equilibrium?** Zero. If it weren't, the free charges would move until they canceled it.

**How do you calculate the force on a charge if you already know the field at that point?** Multiply the charge, with its sign, by the field vector: $\vec{F} = q\vec{E}$.

## What to take away

The electric field is the force on each unit of positive charge. A point charge creates $kQ/r^2$, away from it if positive and toward it if negative. Add several by components with $kQ\vec{r}/r^3$. Then $\vec{F} = q\vec{E}$ gives the force on any charge. Field lines go from positive to negative, are closer where the field is stronger and never cross. Inside a conductor in equilibrium there is no field.
