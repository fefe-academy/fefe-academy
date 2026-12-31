---
title: "Electric Flux and Gauss's Law"
level: 5
subject: physics
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Count how many field lines leave a closed surface and you know the charge inside. A law with one line that says the same as Coulomb's and often says it faster."
---
Suppose that someone shows you a closed box and asks how much charge it contains, without opening it. You may only walk around it with an instrument that measures the electric field. Can you know? You can, exactly. Add up everything that leaves through the walls, subtract what enters, and the result is the charge inside. It doesn't matter where it is, how it is spread or what shape the box has.

## What is flux?

It measures how much field crosses a surface. For a flat surface and a uniform field:

$$
\Phi_E = \vec{E}\cdot\vec{A} = EA\cos\theta
$$

The vector $\vec{A}$ is **perpendicular** to the surface, and its length is the area. So $\theta$ is the angle with the normal. If the field crosses at a right angle, the flux is greatest, and if it only slides along the surface, it is zero. Think of rain on a window: it depends on how you turn it.

If the surface is curved or the field changes, add up small pieces: $\Phi_E = \int\vec{E}\cdot d\vec{A}$.

For a **closed** surface, the normal points **outward**. Field that leaves counts as positive, and field that enters as negative.

**Problem 1. The cube.** A cube with an edge of 20 cm stands in a uniform field of 300 N/C perpendicular to one of its faces. On the face where it enters, $\Phi = -300 \times 0.04 = -12$. On the opposite face, $+12$. On the other four, 0. In total, **zero**. Everything that enters leaves, since there is no charge inside.

## What does Gauss's law say?

$$
\oint\vec{E}\cdot d\vec{A} = \frac{Q_{\text{in}}}{\varepsilon_0}
$$

The total flux through **any** closed surface is the net charge inside divided by $\varepsilon_0 = 8.85 \times 10^{-12}$ C²/(N·m²).

### Where does it come from?

Take a point charge $q$ and a sphere of radius $r$ around it. The field is the same on the whole sphere and perpendicular to it:

$$
\Phi = E \cdot 4\pi r^2 = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2} \cdot 4\pi r^2 = \frac{q}{\varepsilon_0}
$$

The radius has canceled. The field weakens as $\frac{1}{r^2}$ and the area grows as $r^2$. If you deform the sphere, the same lines still cross it. And if the charge is **outside**, each line that enters also leaves, and it contributes nothing.

![Three closed surfaces around charges: a sphere with a charge at its center, an irregular bag with the same charge, which is crossed by the same lines, and a surface with the charge outside, where every line that enters leaves again.](/figures/gauss.svg)

**Problem 2.** Charges of $+5$ nC, $-3$ nC and $+7$ nC are inside a box, and another of $+20$ nC is outside. $\Phi = \frac{(5 - 3 + 7) \times 10^{-9}}{8.85 \times 10^{-12}} = 1{,}017$ N·m²/C. The outer charge changes the **field** on the walls, but not the total **flux**.

**Problem 3. One face.** A charge of 6 nC is at the center of a cube. How much flux crosses each face? By symmetry, a sixth: $\frac{678}{6} = 113$ N·m²/C. You would need a hard integral without Gauss.

And if the charge is at a **corner**? Put eight equal cubes together around it. Each one gets an eighth. The three faces that touch the corner receive nothing, because the field slides along them, so each of the other three gets $\frac{1}{24}$ of $\frac{q}{\varepsilon_0}$, 28.2.

## How do you find a field with Gauss's law?

The law is always true, but it is only **useful** for finding $E$ when there is symmetry. Choose a surface, called Gaussian, on which

- $E$ has the same value and is perpendicular to the surface, so that $\oint E\,dA = E \cdot A$, or
- $E$ is parallel to the surface, and the flux is zero.

Then $E \cdot A = \frac{Q_{\text{in}}}{\varepsilon_0}$, and you isolate $E$.

| Charge | Gaussian surface |
| --- | --- |
| point, sphere | concentric sphere |
| long straight wire, cylinder | coaxial cylinder |
| large flat sheet | box or cylinder that crosses the sheet |

## What does it say about conductors?

Inside a conductor in equilibrium $E = 0$. So any closed surface within the metal has zero flux, and contains no net charge. **All the excess charge is on the outer surface.** If you put a charge $+q$ in a hollow inside the metal, a charge of $-q$ appears on the wall of the hollow, so that the sum is zero, and $+q$ on the outside.

Just outside a conductor with a surface charge density $\sigma$, take a small cylinder half inside the metal. Only its outer lid has flux: $EA = \frac{\sigma A}{\varepsilon_0}$, so $E = \frac{\sigma}{\varepsilon_0}$.

**Problem 4. The Earth.** In good weather there is a field of about 120 V/m near the ground, pointing down. What charge does the Earth have? $\Phi = -E \cdot 4\pi R^2$: $Q = -8.85 \times 10^{-12} \times 120 \times 4\pi(6.37 \times 10^6)^2 = -5.4 \times 10^5$ C. Storms keep recharging it.

## Your turn

**What is the flux through a surface parallel to the field?** Zero. The field slides along it and doesn't cross it, since the normal is at 90° to the field.

**What does the total flux through a closed surface depend on?** Only on the net charge inside. Neither the shape of the surface nor the charges outside matter.

**If the total flux through a closed surface is zero, is the field zero on it?** Not necessarily. The field may enter on one side and leave on the other, as with a cube in a uniform field.

**When is Gauss's law useful for calculating a field?** When the symmetry lets you choose a surface where the field is constant and perpendicular, or parallel to it.

**Where does the extra charge of a conductor go?** To its outer surface. Inside, the field is zero, so no net charge can be there.

## What to take away

The flux counts the field that crosses a surface, $EA\cos\theta$, with the angle measured from the normal. Through a closed surface, the total is the charge inside divided by $\varepsilon_0$, whatever the shape and whatever there is outside. With symmetry, choose a surface that makes the integral a simple product, and the field comes out in one line. In a conductor in equilibrium, all the excess charge is on the surface.
