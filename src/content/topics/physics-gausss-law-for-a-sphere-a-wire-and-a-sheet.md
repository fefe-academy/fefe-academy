---
title: "Gauss's Law for a Sphere, a Wire and a Sheet"
level: 5
subject: physics
unit: "B"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three symmetries, three surfaces, three results that you will use again and again. Obtain each field in two lines, inside and outside."
---
What field does a charged cloud make, or a long cable, or the plate of a capacitor? With Coulomb you would have to add the effect of billions of charges, each with its own distance and angle. With Gauss, each case takes two lines. The condition is that the charge be spread with some symmetry, and that you choose a surface that respects it.

## What is the recipe?

1. **Symmetry.** Decide in which direction the field points and on what it depends.
2. **Surface.** Draw a closed one that passes through your point, where $E$ is constant and perpendicular, or parallel.
3. **Flux.** Write $E \times$ (area that is crossed).
4. **Charge inside.** Calculate only what is inside, with the density.
5. Isolate $E$.

The densities: $\lambda$ for charge per length (C/m), $\sigma$ per area (C/m²), $\rho$ per volume (C/m³).

## The sphere

**Outside** ($r > R$). A sphere with a charge $Q$ spread evenly. Gaussian surface: a sphere of radius $r$.

$$
E \cdot 4\pi r^2 = \frac{Q}{\varepsilon_0} \quad \Rightarrow \quad E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2} = k\frac{Q}{r^2}
$$

As if all the charge were at the center. The same happens with gravity, and that is why we can treat planets as points.

**Inside** ($r < R$) it depends on where the charge is.

- **Conductor or hollow shell:** there is no charge inside, so $E = 0$.
- **Solid insulator, with charge throughout its volume:** the Gaussian sphere contains $Q\frac{r^3}{R^3}$, so

$$
E = k\frac{Q}{R^3}\,r = \frac{\rho\,r}{3\varepsilon_0}
$$

It grows in a straight line from the center to the surface.

![A graph of the field against the distance to the center. For a solid insulating sphere it rises in a straight line up to the surface and then falls. For a metal sphere it is zero inside and jumps at the surface.](/figures/sphere-field.svg)

**Problem 1.** A metal sphere with a radius of 10 cm has 8 nC. Find the field at 5 cm, just outside the surface and at 20 cm, and the potential at the center.

At 5 cm: 0. At the surface: $\frac{72}{0.01} = 7{,}200$ N/C. At 20 cm: 1,800 N/C.

The potential inside **isn't** zero. As $E = 0$, it is constant and equal to that of the surface: $V = \frac{kQ}{R} = \frac{72}{0.1} = 720$ V.

## The long straight wire

By symmetry, the field points straight outward from the wire and depends only on the distance $r$. Gaussian surface: a **cylinder** around it, with radius $r$ and length $\ell$. The field is parallel to the two lids, so they contribute nothing. Through the side:

$$
E \cdot 2\pi r\ell = \frac{\lambda\ell}{\varepsilon_0} \quad \Rightarrow \quad E = \frac{\lambda}{2\pi\varepsilon_0 r}
$$

It falls as $\frac{1}{r}$, more slowly than a point charge. The length $\ell$ of the cylinder that you invented has canceled, as it should.

**Problem 2.** A long wire has 2 nC per meter. Find the field at 5 cm and the work of the field when 1 nC goes from 5 to 15 cm.

$E = \frac{2 \times 9 \times 10^9 \times 2 \times 10^{-9}}{0.05} = 720$ N/C. The potential comes from the integral of $\frac{1}{r}$, a logarithm:

$$
V_1 - V_2 = \int_{r_1}^{r_2}\frac{2k\lambda}{r}\,dr = 2k\lambda\ln\frac{r_2}{r_1} = 36\ln 3 = 39.6 \text{ V}
$$

$W = 39.6$ nJ. Here you can't put the zero of the potential at infinity, because the logarithm grows without end.

## The large flat sheet

The field leaves perpendicular to the sheet, equally on both sides. Gaussian surface: a **cylinder** that crosses the sheet, with lids of area $A$. The side contributes nothing, and there are **two** lids:

$$
2EA = \frac{\sigma A}{\varepsilon_0} \quad \Rightarrow \quad E = \frac{\sigma}{2\varepsilon_0}
$$

It doesn't depend on the distance. Of course, that is true while you are close compared with the size of the sheet.

**Two parallel plates** with $+\sigma$ and $-\sigma$. Between them the two fields point the same way and add up: $E = \frac{\sigma}{\varepsilon_0}$. Outside they cancel: 0. That is a **capacitor**, a box of uniform field.

**Problem 3.** A plate has $\sigma = 5$ nC/m². $E = \frac{5 \times 10^{-9}}{2 \times 8.85 \times 10^{-12}} = 282$ N/C. A ball of 0.1 g with 1 μC hangs from a string next to it. $\tan\alpha = \frac{qE}{mg} = \frac{2.82 \times 10^{-4}}{9.8 \times 10^{-4}} = 0.288$: 16.1°.

### How do the three compare?

| Source | Field | Shape of the flux |
| --- | --- | --- |
| point or sphere | $\propto \frac{1}{r^2}$ | spreads over a sphere |
| line | $\propto \frac{1}{r}$ | spreads over a cylinder |
| plane | constant | doesn't spread |

The more the source extends, the less the lines can open out.

## Your turn

**What Gaussian surface do you use for a long charged wire?** A cylinder with the wire as its axis. The field crosses only its side, always at a right angle.

**Why does the field of a solid insulating sphere grow inside with the distance to the center?** The Gaussian sphere contains more and more charge. The charge grows as $r^3$ and the area only as $r^2$.

**What are the field and the potential inside a charged metal sphere?** The field is zero, and the potential is constant and equal to that of the surface, $kQ/R$.

**Why does the field of a large sheet not depend on the distance?** Its lines are parallel and don't spread out, so they are always equally close together.

**What is the field outside a capacitor with two large, opposite plates?** Zero, because the fields of both plates have the same size and opposite directions there.

## What to take away

Look for the symmetry, choose the surface, write flux equals charge inside over $\varepsilon_0$ and isolate the field. Outside a sphere the field is that of a point charge. Inside it is zero for a conductor and grows with $r$ for a uniform insulator. A long wire gives $\lambda/(2\pi\varepsilon_0r)$, and a large sheet $\sigma/(2\varepsilon_0)$ at any distance. Between two opposite plates it is $\sigma/\varepsilon_0$, and outside, zero.
