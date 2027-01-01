---
title: "The Lorentz Force on a Moving Charge"
level: 5
subject: physics
unit: "C"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A magnet ignores a charge at rest and pushes a moving one sideways. Use the vector product to find the size and the direction of that strange force."
---
Every force you know pushes or pulls along some line toward its source. The magnetic one doesn't. If a charge goes forward and the magnet is above it, the push comes from the side. And if the charge stands still, nothing happens. This sideways force makes the auroras glow in the polar sky, keeps the particles of an accelerator inside their ring and moves every electric motor.

## What is the force?

A charge $q$ that moves with velocity $\vec{v}$ in a magnetic field $\vec{B}$ feels

$$
\vec{F} = q\,\vec{v} \times \vec{B}
$$

It is called the **Lorentz force**. Its size is $F = \lvert q\rvert vB\sin\theta$, where $\theta$ is the angle between $\vec{v}$ and $\vec{B}$.

- It is greatest when the charge moves **perpendicular** to the field.
- It is **zero** if it moves along the field or is at rest.

$B$ is measured in **teslas**: $1 \text{ T} = 1 \text{ N}/(\text{A}\cdot\text{m})$. A tesla is a lot. The field of the Earth is about $5 \times 10^{-5}$ T, a refrigerator magnet has some $5 \times 10^{-3}$ T, and a hospital scanner 1.5 to 3 T.

## How do you find the direction?

**Right-hand rule.** Point the fingers of your right hand along $\vec{v}$ and curl them toward $\vec{B}$. Your thumb shows the direction of $\vec{v} \times \vec{B}$, the force on a **positive** charge. For a negative one, reverse it.

![Three vectors at right angles: the velocity to the right, the magnetic field into the page and the force upward, for a positive charge. For a negative charge the force points down.](/figures/right-hand.svg)

In drawings, a field that comes **out** of the paper is shown with dots, ⊙, like the tip of an arrow that comes toward you. One that goes **in** is shown with crosses, ⊗, like its feathers.

**With components**, use the determinant. You don't need your hand.

**Problem 1.** A proton moves with $\vec{v} = 2 \times 10^5\,\hat{\imath}$ m/s in $\vec{B} = 0.3\,\hat{\jmath}$ T. $\hat{\imath} \times \hat{\jmath} = \hat{k}$, so $\vec{F} = 1.6 \times 10^{-19} \times 2 \times 10^5 \times 0.3\,\hat{k} = 9.6 \times 10^{-15}\,\hat{k}$ N. An electron with the same velocity would feel $-9.6 \times 10^{-15}\,\hat{k}$ N.

**Problem 2.** An electron moves with $\vec{v} = (3\,\hat{\imath} - 2\,\hat{\jmath}) \times 10^6$ m/s in $\vec{B} = 0.1\,\hat{\imath} + 0.2\,\hat{k}$ T. Find the force.

$$
\vec{v} \times \vec{B} = 10^6\begin{vmatrix} \hat{\imath} & \hat{\jmath} & \hat{k} \\ 3 & -2 & 0 \\ 0.1 & 0 & 0.2 \end{vmatrix} = 10^6(-0.4\,\hat{\imath} - 0.6\,\hat{\jmath} + 0.2\,\hat{k})
$$

Multiply by $-1.6 \times 10^{-19}$: $\vec{F} = (6.4\,\hat{\imath} + 9.6\,\hat{\jmath} - 3.2\,\hat{k}) \times 10^{-14}$ N. Check: $\vec{F}\cdot\vec{v}$ is proportional to $6.4 \times 3 - 9.6 \times 2 = 0$.

## Why does it do no work?

The force is always **perpendicular** to the velocity, so its power $\vec{F}\cdot\vec{v}$ is zero. A magnetic field can bend the path of a charge, but it never changes its **speed** or its kinetic energy. To accelerate particles you need an electric field. The magnets only steer.

## What if there is an electric field too?

Add both:

$$
\vec{F} = q\left(\vec{E} + \vec{v} \times \vec{B}\right)
$$

**The velocity selector.** Put $\vec{E}$ and $\vec{B}$ at right angles to each other and to the beam, so that the two forces are opposed. A particle goes straight on only if $qE = qvB$:

$$
v = \frac{E}{B}
$$

Faster ones are deflected to the magnetic side and slower ones to the electric one. A hole at the end lets only the chosen speed through. The charge and the mass don't matter.

**Problem 3.** You want electrons at $4 \times 10^6$ m/s and have a field of 25 mT. $E = vB = 10^5$ V/m. If the electrons move along $+\hat{\imath}$ and $\vec{B}$ along $+\hat{k}$, then $\vec{v} \times \vec{B} = vB(\hat{\imath} \times \hat{k}) = -vB\,\hat{\jmath}$. To cancel it, $\vec{E} = +10^5\,\hat{\jmath}$ V/m. The sign of the charge doesn't matter.

In 1897 J. J. Thomson used crossed fields like these to measure the ratio between the charge and the mass of the electron, the first particle found inside the atom.

**Problem 4. The Hall effect.** A strip of metal 2 cm wide carries a current in a field of 1.5 T perpendicular to it. The electrons, which move at 0.5 mm/s, are pushed toward one edge, until the electric field that they create stops the process: $V = vBd = 5 \times 10^{-4} \times 1.5 \times 0.02 = 15\ \mu$V. It is tiny, but in semiconductors it is much larger, and many phones use it to find north.

## Your turn

**What force does a magnetic field make on a charge at rest?** None. The force is proportional to the speed, so it needs the charge to move.

**A charge moves exactly along the magnetic field. What happens to it?** It continues in a straight line, because the angle is zero and so is the vector product.

**Why can't a magnetic field increase the speed of a particle?** Its force is always perpendicular to the velocity. It does no work, so the kinetic energy doesn't change.

**What changes in the direction of the force if the particle is an electron and not a proton?** It is reversed, because the charge is negative and multiplies the vector product.

**Which particles go straight through a velocity selector?** Those with $v = \frac{E}{B}$, whatever their charge and mass are. The others are deflected.

## What to take away

A moving charge in a magnetic field feels $q\vec{v} \times \vec{B}$, perpendicular to both. Find its direction with the right hand or with a determinant, and reverse it for negative charges. It is zero if the charge is at rest or moves along the field. Since it does no work, it changes the direction and never the speed. With crossed electric and magnetic fields, only the particles with $v = E/B$ go straight.
