---
title: "Gravitational Field Problems"
level: 5
subject: physics
unit: "A"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Five complete problems, from planets with unknown data to spacecraft that change orbit. Everything about gravity together, solved with the order of a blackboard."
---
A good problem about gravity rarely needs more than three equations. The difficulty is to decide which, and in what order. In this lesson there is almost no new theory. There are five long problems of the kind that mixes field, potential, orbits and energy. Cover the solution, try each part yourself, and look only when you have written something.

## Which tools do you have?

| They ask for… | Use |
| --- | --- |
| gravity, weight, zero field | $\vec{g} = -\dfrac{GM}{r^2}\hat{r}$, vector sum |
| work, launches, escapes | $U = -\dfrac{GMm}{r}$ and conservation of energy |
| speed or period in orbit | $\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$ |
| two points of an ellipse | energy and $r_1v_1 = r_2v_2$ |
| comparison of two planets | quotients, without $G$ |

Three habits prevent most mistakes. Measure $r$ from the **center**. Change kilometers to meters before squaring. And replace $GM$ with $g_0R^2$ if you have $g_0$ and $R$.

## Problem 1. The unknown planet

*A planet has a radius of 4,200 km. An object dropped from 10 m above its surface takes 2.1 s to fall. (a) Find $g_0$, its mass and its mean density. (b) Find the escape speed. (c) How high must a satellite orbit to have a period of 5 h?*

**(a)** $g_0 = \frac{2h}{t^2} = \frac{20}{4.41} = 4.54$ m/s². $M = \frac{g_0R^2}{G} = \frac{4.54 \times (4.2 \times 10^6)^2}{6.67 \times 10^{-11}} = 1.20 \times 10^{24}$ kg. The volume is $3.10 \times 10^{20}$ m³, and the density 3,870 kg/m³. It is a rocky planet with a small core.

**(b)** $v_e = \sqrt{2g_0R} = \sqrt{2 \times 4.54 \times 4.2 \times 10^6} = 6.17$ km/s.

**(c)** $r^3 = \frac{g_0R^2T^2}{4\pi^2} = \frac{8.00 \times 10^{13} \times (18{,}000)^2}{39.48} = 6.57 \times 10^{20}$, $r = 8.69 \times 10^6$ m and $h = 4{,}490$ km.

## Problem 2. A comparison

*A planet has three times the density of the Earth and half its radius. (a) What is its gravity? (b) How would the period of a pendulum change? (c) And that of a satellite that skims the surface?*

**(a)** $g = \frac{4}{3}\pi G\rho R$, so $g = 3 \times \frac{1}{2} \times 9.8 = 14.7$ m/s².

**(b)** $T = 2\pi\sqrt{\frac{\ell}{g}}$: it is divided by $\sqrt{1.5}$, and becomes 0.816 times that on the Earth.

**(c)** $T = 2\pi\sqrt{\frac{R^3}{GM}} = \sqrt{\frac{3\pi}{G\rho}}$. It depends only on the **density**: 0.577 times. On the Earth it is 84 minutes, and on this planet 49.

## Problem 3. Three masses

*Masses of 4 kg are at $A(0, 0)$, $B(3, 0)$ and $C(0, 4)$, in meters. (a) Find the field at $D(3, 4)$. (b) Find the potential at $D$ and the work needed to take 1 kg from $D$ to infinity.*

![A rectangle of 3 by 4 meters with masses at three corners. At the fourth, three arrows point to each of the masses, and a thicker one is their sum.](/figures/three-masses.svg)

**(a)** From $B$ (4 m below): $-\frac{4}{16}\hat{\jmath} = -0.25\hat{\jmath}$. From $C$ (3 m to the left): $-\frac{4}{9}\hat{\imath} = -0.444\hat{\imath}$. From $A$: $\vec{r} = (3, 4)$, $-\frac{4}{125}(3, 4) = (-0.096, -0.128)$.

Sum: $\vec{g} = -G(0.540\,\hat{\imath} + 0.378\,\hat{\jmath})$, with a size of $0.659G = 4.40 \times 10^{-11}$ N/kg.

**(b)** $V = -G\left(\frac{4}{5} + \frac{4}{4} + \frac{4}{3}\right) = -3.13G = -2.09 \times 10^{-10}$ J/kg. It takes $+2.09 \times 10^{-10}$ J.

## Problem 4. The comet

*A comet passes at $8.8 \times 10^{10}$ m from the Sun at 54.6 km/s. ($GM = 1.33 \times 10^{20}$.) (a) Is it bound? (b) What is its farthest distance, and how fast does it move there? (c) What is its period?*

**(a)** $\frac{E}{m} = \frac{v^2}{2} - \frac{GM}{r} = 1.4906 \times 10^9 - 1.5114 \times 10^9 = -2.08 \times 10^7$ J/kg. Negative: it is bound, although only just.

**(b)** $2a = \frac{GM}{|E/m|} = \frac{1.33 \times 10^{20}}{2.08 \times 10^7} = 6.4 \times 10^{12}$ m. The farthest distance is $6.4 \times 10^{12} - 0.09 \times 10^{12} = 6.3 \times 10^{12}$ m, beyond Neptune. $v_2 = 54.6 \times \frac{8.8 \times 10^{10}}{6.3 \times 10^{12}} = 0.76$ km/s.

**(c)** $T = 2\pi\sqrt{\frac{a^3}{GM}}$ with $a = 3.2 \times 10^{12}$: $3.1 \times 10^9$ s, 99 years.

The subtraction in (a) loses almost all the digits. With such close numbers, keep as many as you can.

## Problem 5. Changing orbits with an engine

*A spacecraft of 2,000 kg is in a circular orbit with $r_1 = 7.0 \times 10^6$ m. It fires its engine for an instant and enters an ellipse whose farthest point is at $r_2 = 1.4 \times 10^7$ m. By how much must it increase its speed? What must it do at $r_2$ to stay there in a circle?*

Before: $v = \sqrt{\frac{GM}{r_1}} = 7{,}550$ m/s.

In the ellipse, $2a = r_1 + r_2 = 2.1 \times 10^7$ m: $v_1 = \sqrt{2GM\left(\frac{1}{r_1} - \frac{1}{2a}\right)} = \sqrt{2 \times 3.99 \times 10^{14} \times 9.524 \times 10^{-8}} = 8{,}718$ m/s. It must gain 1,168 m/s.

At $r_2$ it arrives with $8{,}718 \times \frac{7}{14} = 4{,}359$ m/s. The circle there needs 5,339 m/s, so it has to fire again, for 980 m/s more. It accelerated twice, and it ends up **slower** than before. Gravity took the difference.

## Your turn

**What distance do you put in the formulas of gravitation for a satellite at a height $h$?** $R + h$, because all the distances are measured from the center of the planet.

**How can you avoid $G$ and $M$ if you know the gravity and the radius of the planet?** Replace the product $GM$ with $g_0R^2$.

**How do you know if a comet will return?** Calculate its total energy per kilogram. If it is negative, its orbit is an ellipse, and it returns.

**Where on an elliptical orbit can you use $r_1v_1 = r_2v_2$?** At the closest and the farthest points, where the velocity is perpendicular to the radius.

**What does the period of a satellite that skims a planet depend on?** Only on the mean density of the planet, not on its size or on the mass of the satellite.

## What to take away

Classify each question before you calculate: fields are added as vectors, potentials as numbers, launches use energy, and orbits use gravity as the centripetal force. For ellipses, combine energy and angular momentum at the two extreme points. To compare planets, divide and let the constants cancel. Measure from the center, work in meters, and check whether the size of the result makes sense.
