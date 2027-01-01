---
title: "Moment of Inertia: Mass That Resists Turning"
level: 4
subject: physics
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two wheels with the same mass can be easy or hard to spin. It depends on how far the mass is from the axis, and the distance counts squared."
---
Take two cans of soup of the same size and weight, one with clear broth and the other with thick pea cream, and let them roll down a board at the same time. The broth wins every time, and by a lot. Nobody cheated at the start, and they have the same mass and the same shape. To explain this race, mass isn't enough. You need to know which part of it turns, and how far from the middle it is.

## Kinetic energy of something that spins

A spinning wheel doesn't go anywhere, but it has energy. Just try to stop it with your hand. Add it up piece by piece. A piece with the mass $m_i$ at the distance $r_i$ from the axis moves at $v_i = \omega r_i$, so

$$
K = \sum\tfrac{1}{2}m_iv_i^2 = \tfrac{1}{2}\left(\sum m_ir_i^2\right)\omega^2
$$

The angular speed is the same for all pieces, and it comes out of the sum. What's left in the parentheses is a property of the body and its axis. It's called the **moment of inertia**:

$$
I = \sum m_ir_i^2 \qquad\qquad K = \tfrac{1}{2}I\omega^2
$$

Compare that with $\frac{1}{2}mv^2$. In rotation, $I$ plays the part of the mass and $\omega$ the part of the velocity. But there's a difference. Your mass is always the same, whatever you do. Your moment of inertia changes when you stretch out your arms.

**Example 1.** Two balls of 2.0 kg are fixed to the ends of a light rod, each 0.50 m from the axis in the middle. $I = 2 \times 2.0 \times 0.50^2 = 1.0$ kg·m². If you move the axis to one of the balls, that one counts for nothing and the other one is 1.0 m away: $I = 2.0 \times 1.0^2 = 2.0$ kg·m². It's the same object, with another axis and twice the inertia.

## Bodies with shape

For a solid body, the sum becomes an integral. Somebody has done them all, and you can look them up:

| Body | Axis | $I$ |
|---|---|---|
| ring or thin tube | its axis | $mR^2$ |
| disk or solid cylinder | its axis | $\frac{1}{2}mR^2$ |
| solid ball | through the center | $\frac{2}{5}mR^2$ |
| hollow ball | through the center | $\frac{2}{3}mR^2$ |
| thin rod | through the middle | $\frac{1}{12}mL^2$ |
| thin rod | at one end | $\frac{1}{3}mL^2$ |

You don't have to memorize the fractions, but you should be able to put them in order. In a ring, all the mass is as far out as it can be, so it has the largest number, 1. In a disk, some of it is closer in. In a ball, there's even more near the axis. The fraction tells you **how far out** the mass is.

![A ring, a hollow ball, a disk and a solid ball in a row with the same mass and radius, above bars that show their moments of inertia: one, two thirds, one half and two fifths of m R squared.](/figures/inertia-shapes.svg)

**Example 2.** A bicycle wheel has a mass of 1.2 kg and a radius of 0.34 m, and nearly all of it's in the rim. $I = 1.2 \times 0.34^2 = 0.139$ kg·m². When you ride at 8.0 m/s, $\omega = \frac{8.0}{0.34} = 23.5$ rad/s, and it has $\frac{1}{2} \times 0.139 \times 23.5^2 = 38$ J of rotation, plus another 38 J because it moves forward. So each gram in the rim costs you twice. Racing cyclists pay a lot of money for light wheels, and now you know why.

## How do you get one of those fractions?

Take a thin rod of length $L$ and turn it about one end. A little piece $dx$ at the distance $x$ has the mass $\frac{m}{L}\,dx$:

$$
I = \int_0^L x^2\,\frac{m}{L}\,dx = \frac{m}{L}\cdot\frac{L^3}{3} = \tfrac{1}{3}mL^2
$$

About the middle, you go from $-\frac{L}{2}$ to $\frac{L}{2}$, and it's $\frac{1}{12}mL^2$. That's four times less. Try it with a broom. Turn it around its middle and then around its end, and you'll feel the four in your wrist.

## Moving the axis

There's a shortcut. If you know $I$ about an axis through the center of mass, then about any **parallel** axis at the distance $d$ it's

$$
I = I_{cm} + md^2
$$

**Example 3.** For the rod at its end, $d = \frac{L}{2}$: $I = \frac{1}{12}mL^2 + \frac{1}{4}mL^2 = \frac{1}{3}mL^2$. It fits. It also tells you that the axis through the center of mass is always the easiest one to turn about.

![A rod seen from the side with two axes, one through its center of mass and a parallel one at its end, separated by the distance d.](/figures/parallel-axis.svg)

## And the two cans?

The broth hardly turns. The can slips around it, and the liquid only slides down. So almost all of the energy goes into moving forward. The pea cream sticks to the can and has to spin along with it. Part of its energy goes into the rotation, and there's less left for speed.

## Your turn

**What does the moment of inertia of a body depend on?** On its mass, on how that mass is spread out, and on which axis it turns about.

**A ring and a disk have the same mass and radius. Which is harder to spin?** The ring. All of its mass is at the greatest distance, so its moment of inertia is twice as large.

**If all the distances to the axis are doubled, what happens to $I$?** It becomes four times as large, because the distance is squared.

**About which of all parallel axes is $I$ the smallest?** About the one through the center of mass.

**Why do tightrope walkers carry a long pole?** It has a lot of mass far from the axis, so they have a large moment of inertia and tip over slowly enough to correct it.

## What to take away

The moment of inertia $I = \sum m_ir_i^2$ says how hard it is to change a body's rotation, and it depends on the axis. Mass far from the axis counts most, because the distance is squared. The energy of rotation is $\frac{1}{2}I\omega^2$. If you know $I$ about the center of mass, the parallel axis theorem gives it for every parallel axis.
