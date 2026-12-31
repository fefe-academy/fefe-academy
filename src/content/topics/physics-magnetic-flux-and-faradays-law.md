---
title: "Magnetic Flux and Faraday's Law"
level: 5
subject: physics
unit: "D"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Move a magnet near a coil and a current appears with no battery. Learn to calculate it from the only thing that matters, how fast the flux changes."
---
Faraday wrote in his notebook in 1822: convert magnetism into electricity. It took him nine years. He put magnets beside wires in every way he could think of, and nothing. One day in 1831 he noticed that the needle jumped at the instant he switched a coil **on**, and then went back to zero. That was the piece he had been missing. Magnetism isn't enough. It has to change.

## What is magnetic flux?

It counts how much field crosses a surface, just like electric flux:

$$
\Phi_B = \vec{B}\cdot\vec{A} = BA\cos\theta
$$

in **webers**, 1 Wb = 1 T·m². The angle is measured from the **normal**. For a coil with $N$ turns, the total flux is $N\Phi_B$.

**Problem 1.** A circular loop with a radius of 5 cm is in 0.4 T. If its normal makes 60° with the field, $\Phi_B = 0.4 \times \pi \times 0.0025 \times 0.5 = 1.57$ mWb.

## What does Faraday's law say?

When the flux through a circuit **changes**, an electromotive force (emf) appears in it:

$$
\mathcal{E} = -N\frac{d\Phi_B}{dt}
$$

It is measured in volts. The **emf** is the energy given to each coulomb around the circuit, as a battery would. If the circuit is closed and has a resistance $R$, a current $I = \frac{\mathcal{E}}{R}$ flows. The minus sign has to do with the direction, and we will deal with it in the next lesson.

If you only know the start and the end, use the average: $\mathcal{E}_{\text{avg}} = -N\frac{\Delta\Phi_B}{\Delta t}$.

### How can you change the flux?

$\Phi_B = BA\cos\theta$ has three factors, so there are three ways:

| What changes | How | Example |
| --- | --- | --- |
| $B$ | moving a magnet, or changing the current of a coil | induction stove, transformer |
| $A$ | stretching, or sliding a bar | a bar on rails |
| $\theta$ | turning the coil | generator |

![Three drawings of a loop in a magnetic field: in the first the field grows, in the second a side of the loop slides outward, in the third the loop turns.](/figures/flux-ways.svg)

If the flux is large but constant, there is **no** emf. What counts is the rate.

## Worked problems

**Problem 2. The field changes.** A coil with 200 turns and an area of 25 cm² is perpendicular to a field that drops from 0.6 T to 0.1 T in 0.05 s. Its resistance is 10 Ω. $\mathcal{E} = 200 \times \frac{0.5 \times 25 \times 10^{-4}}{0.05} = 5$ V. $I = 0.5$ A, only during those 0.05 s.

**Problem 3. With a function.** A field $B = 0.2t^2 - 0.6t$ T crosses a loop of 0.04 m² with 50 turns. The total flux is $50 \times 0.04B = 2B$. $\mathcal{E} = -2(0.4t - 0.6) = 1.2 - 0.8t$ V. At $t = 1.5$ s it is zero, exactly when $B$ is at its minimum of $-0.45$ T. The emf doesn't look at the value of the field, but at its slope.

**Problem 4. The area changes.** A bar of length $\ell$ slides at a speed $v$ on two rails joined at one end, in a field $B$ perpendicular to them. In a time $dt$ the area grows by $\ell v\,dt$:

$$
\mathcal{E} = B\ell v
$$

With $B = 0.5$ T, $\ell = 20$ cm and $v = 3$ m/s: 0.3 V.

There is another way to understand it. The charges in the bar move with it, so they feel $q\vec{v} \times \vec{B}$ along the bar. That force, $qvB$ over the length $\ell$, does the work $qvB\ell$. For each coulomb, $vB\ell$. The bar is a battery.

**A plane** with a wingspan of 60 m flies at 250 m/s where the vertical field is $4 \times 10^{-5}$ T: $\mathcal{E} = 0.6$ V between the tips. You can't light a bulb with it, because the wires that you would connect also move with the plane and produce the same emf.

**Problem 5. The charge that passes.** A loop of resistance $R$ is pulled out of a field. How much charge flows? $Q = \int I\,dt = \frac{1}{R}\int\frac{d\Phi}{dt}dt$:

$$
Q = \frac{N\,\lvert\Delta\Phi_B\rvert}{R}
$$

It doesn't depend on whether you pull slowly or quickly. With this you can measure a magnetic field.

### Where do you meet it?

In an **induction stove** a coil under the glass creates a field that changes thousands of times per second. It induces currents in the bottom of the pan, which heats up, while the glass is warmed only by the pan. The same idea works in the wireless charger of a phone, in a metal detector, in the pickups of an electric guitar and in contactless cards.

## Your turn

**What must happen to the magnetic flux for a current to be induced in a loop?** It must change. A constant flux, however large, doesn't induce anything.

**In what three ways can the flux through a loop change?** By changing the field, the area or the angle between the loop and the field.

**A coil is turned so that its plane is parallel to the field. What is the flux?** Zero, because the normal makes 90° with the field and no line crosses the coil.

**Two identical magnets enter two equal coils, one faster than the other. Which induces the larger emf?** The faster one, because the flux changes by the same amount in less time.

**Does the charge that circulates when a loop leaves a field depend on how fast it leaves?** It doesn't. A slower exit gives a smaller current for a longer time, and the product is the same.

## What to take away

The magnetic flux is $BA\cos\theta$, with the angle from the normal. When it changes, it induces an emf equal to $N$ times its rate of change. You can change the field, the area or the angle. If you have a function, take the derivative, and if you have only two values, the average. A bar that cuts field lines gives $B\ell v$. The charge that circulates depends only on the total change of flux and the resistance.
