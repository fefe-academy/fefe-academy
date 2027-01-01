---
title: "Electric Field Problems"
level: 5
subject: physics
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Five complete problems that mix fields, potentials, work and motion. Learn to plan each one before you touch the calculator."
---
In this subject the formulas look alike. There is $\frac{1}{r}$ and $\frac{1}{r^2}$, there are $U$, $V$, $E$ and $F$, and each has its sign. People who fail rarely lack a formula. They use the right one in the wrong place. So before each problem we will spend a moment on deciding what kind of quantity we are looking for.

## Which quantity do you need?

| | Vector | Scalar |
| --- | --- | --- |
| depends on the charge you put there | $\vec{F} = q\vec{E}$ | $U = qV$ |
| depends only on the point | $\vec{E} = k\dfrac{Q}{r^2}\hat{r}$ | $V = k\dfrac{Q}{r}$ |

Go along a row by multiplying by $q$. Go from the scalar to the vector with a derivative. If they ask for a **work** or a **speed**, use the right column. If they ask for a **force** or an **acceleration**, the left one.

**Signs.** In $V$ and $U$ the signs of the charges go into the formula. In $E$ and $F$, decide on one method and keep to it.

## Problem 1. Two charges and a trip

*$Q_1 = +8$ nC at $A(-3, 0)$ m and $Q_2 = +8$ nC at $B(3, 0)$ m. (a) Find the field and the potential at $C(0, 4)$ m. (b) A particle with $q = -2$ nC and $m = 10^{-9}$ kg is released from rest at $C$. With what speed does it reach the origin? (c) What does it do afterward?*

**(a)** Each is 5 m away. The horizontal parts cancel: $E_y = 2 \times \frac{72}{25} \times \frac{4}{5} = 4.61$ N/C, upward. $V_C = 2 \times \frac{72}{5} = 28.8$ V.

**(b)** $V_O = 2 \times \frac{72}{3} = 48$ V. $\frac{1}{2}mv^2 = q(V_C - V_O) = -2 \times 10^{-9} \times (28.8 - 48) = 3.84 \times 10^{-8}$ J. $v = 8.76$ m/s.

You can't use $v^2 = 2ax$ here, since the field changes along the way.

**(c)** At the origin the field is zero, but it has speed. It goes on to $(0, -4)$, stops, and comes back. It oscillates for as long as nothing disturbs it.

## Problem 2. Find the charge

*The potential at a point is 600 V and the field is 200 N/C. Both are created by one point charge. Find the distance and the charge.*

$E = \frac{kQ}{r^2}$ and $V = \frac{kQ}{r}$. Divide: $\frac{V}{E} = r = 3$ m. $Q = \frac{Vr}{k} = \frac{1{,}800}{9 \times 10^9} = 200$ nC.

If $V$ were $-600$ V, the charge would be negative. $E$ alone, as a size, wouldn't tell you.

## Problem 3. The square

*Charges $+q$, $+q$, $-q$ and $-q$, with $q = 5$ nC, are at the corners of a square with sides of 20 cm, in that order around it. Find the field and the potential at the center.*

![A square with two positive charges on the left side and two negative ones on the right. At the center, the four fields are drawn and add up to one arrow to the right.](/figures/square-charges.svg)

**Potential:** two positive and two negative at the same distance: zero.

**Field:** put the positive ones on the left and the negative ones on the right. Each is $\frac{20}{\sqrt{2}} = 14.1$ cm away, and gives $\frac{45}{0.02} = 2{,}250$ N/C. All four have their horizontal part to the right, $2{,}250\cos 45°$, and the vertical parts cancel: $E = 4 \times 2{,}250 \times 0.7071 = 6{,}364$ N/C.

If they alternated, $+, -, +, -$, the field would be zero as well.

## Problem 4. With gravity too

*Two horizontal plates 5 cm apart have 1,000 V between them, with the positive one below. A drop of $m = 4 \times 10^{-12}$ kg enters halfway at 0.8 m/s, horizontally. The plates are 10 cm long. For what values of its charge does it get out?*

The time inside is $\frac{0.1}{0.8} = 0.125$ s. It may deviate by at most 2.5 cm: $|a| \leq \frac{2 \times 0.025}{0.125^2} = 3.2$ m/s².

$E = 20{,}000$ V/m, upward. $a = \frac{qE}{m} - g$. The limits: $q = \frac{m(g \pm 3.2)}{E}$, between $1.32 \times 10^{-15}$ and $2.6 \times 10^{-15}$ C. Drops with less charge fall on the lower plate, and those with more hit the upper one.

## Problem 5. Two metal spheres

*A metal sphere with a radius of 6 cm has 12 nC. It is joined with a long wire to another with a radius of 3 cm, without charge. Find the final charges, the potential, and the field at each surface.*

Charge moves until both have the **same potential**: $\frac{kQ_1}{R_1} = \frac{kQ_2}{R_2}$, so the charge is shared in proportion to the radius: 8 and 4 nC. $V = \frac{72}{0.06} = 1{,}200$ V. At first it was 1,800 V.

Fields: $\frac{V}{R}$: 20,000 and 40,000 N/C. The **smaller** sphere has the stronger field. That is the effect of the points, explained. On a sharp tip the radius is tiny, the field becomes enormous, and the air conducts.

Part of the energy has disappeared: $\frac{1}{2}QV$ went from $1.08 \times 10^{-5}$ to $0.72 \times 10^{-5}$ J. The wire warmed up.

## Your turn

**You need the speed of a charge at a point after a trip. Which quantity do you use?** The potential at the start and at the end. The change in kinetic energy is $q(V_1 - V_2)$.

**Why can't you use the equations of constant acceleration near a point charge?** The field changes with the distance, so the force and the acceleration aren't constant.

**How do you find the distance to a point charge if you know $V$ and $E$?** Divide them: $\frac{V}{E} = r$, because one goes as $\frac{1}{r}$ and the other as $\frac{1}{r^2}$.

**What becomes equal when you join two charged conductors with a wire?** Their potentials. The charge moves from one to the other until there is no difference.

**Which of two joined metal spheres has the stronger field at its surface?** The smaller one, since at the same potential the field is $\frac{V}{R}$.

## What to take away

Decide first whether you need a vector or a scalar, and whether it belongs to the point or to the charge. Fields and forces are added by components, and potentials and energies as numbers with their signs. For speeds, use $q\Delta V$. Use the symmetry before you calculate. Joined conductors share one potential. And when a charge moves between plates, treat it as a throw and include the weight if the particle is heavy.
