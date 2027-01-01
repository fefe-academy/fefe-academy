---
title: "Recoil, Explosions and Rockets"
level: 4
subject: physics
unit: "C"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "If nothing pushes from outside, the parts of a body can fly in all directions, and their momenta still add up to what they were before. Rockets live on that."
---
In January 1920, *The New York Times* made fun of a physics professor named Robert Goddard. He had suggested that a rocket could fly to the Moon. Everybody knows, the paper wrote, that a rocket needs air to push against, and that there isn't any in space. Goddard didn't get to see how it ended. On July 17, 1969, with three people on their way to the Moon, the newspaper printed a short correction. It regretted the error.

## What does a rocket push against?

It pushes against its own gas. Nothing else is needed. Take a system with no forces from outside, or with forces that are small for the short time it takes. Then the total momentum doesn't change:

$$
\sum m_i\vec{v}_i \;(\text{before}) = \sum m_i\vec{v}_i \;(\text{after})
$$

In a collision, two bodies become one. In an **explosion** it's the film running backward: one body becomes two or more. If it was at rest, the sum of the momenta after it has to be zero, so two pieces fly exactly opposite to each other, and

$$
m_1v_1 = m_2v_2
$$

**Example 1.** A rifle of 4.0 kg fires a bullet of 10 g at 800 m/s. The rifle recoils at $\frac{0.010 \times 800}{4.0} = 2.0$ m/s. If you press it against your shoulder, your mass counts too: $\frac{8.0}{74} = 0.11$ m/s. That's why it hurts less if you hold it tight.

## Where does the energy come from?

Momentum is conserved, but the kinetic energy isn't. It grows, because chemical energy or a spring puts it in. And it isn't shared equally. Since $K = \frac{p^2}{2m}$ and both parts have the same $p$,

$$
\frac{K_1}{K_2} = \frac{m_2}{m_1}
$$

**Example 2.** The bullet above has $\frac{1}{2} \times 0.010 \times 800^2 = 3{,}200$ J, and the rifle $\frac{1}{2} \times 4.0 \times 2.0^2 = 8.0$ J. The ratio is 400, just as the masses are. It's lucky for the person who's shooting. When a radium nucleus throws out an alpha particle, the same law applies, and the little particle gets 98% of the energy.

## Three pieces

With three pieces they can't be on one line anymore in general, but the three arrows must close to a triangle. So you find the third one from the components of the other two.

**Example 3.** A firework shell of 2.0 kg stops for an instant at its highest point and bursts into three. One piece of 0.50 kg flies east at 40 m/s and another of 0.80 kg flies north at 30 m/s. What does the third do?

$$
\vec{p}_3 = -(0.50 \times 40,\; 0.80 \times 30) = (-20, -24) \text{ kg·m/s}
$$

Its mass is 0.70 kg, so $\vec{v}_3 = (-28.6, -34.3)$ m/s. That's 45 m/s toward the southwest.

![A shell bursts into three pieces. The momentum arrows of the first two point east and north, the third points southwest, and placed end to end the three arrows form a closed triangle.](/figures/three-pieces.svg)

And if the shell was moving when it burst? Then the sum is the momentum it had. The center of mass goes on along the old parabola as if nothing had happened, while the sparks spread out around it.

## The rocket, step by step

A rocket is an explosion that doesn't stop. In each short moment it throws out a mass $\Delta m$ of gas at the speed $u$ with respect to itself. The gas gets the momentum $u\,\Delta m$ backward, and so the rocket gets the same forward. Per second, that's the **thrust**:

$$
F = u\,\frac{\Delta m}{\Delta t}
$$

**Example 4.** The first stage of a Saturn V burned 13,000 kg per second and threw the gas out at 2,600 m/s. Thrust: $3.4 \times 10^7$ N. The rocket weighed $2.9 \times 10^6$ kg, or $2.8 \times 10^7$ N, so the net force was only about $5 \times 10^6$ N, and it rose with less than 2 m/s² at first. It took ten seconds to clear the tower.

As the fuel is used up, the same thrust has less to push, so the acceleration grows. If you add up all the steps, with an integral, you get the equation that Konstantin Tsiolkovsky found in 1903:

$$
\Delta v = u\,\ln\frac{m_0}{m}
$$

**Example 5.** With $u = 3{,}000$ m/s, you want to reach 7,800 m/s for a low orbit. $\frac{m_0}{m} = e^{2.6} = 13.5$. So of every 13.5 kg on the launch pad, 12.5 are fuel. Nine tenths of a rocket exist only to lift the rest of the fuel, and that's why they're built in stages that are thrown away when they're empty.

## Your turn

**A body at rest breaks into two pieces. What can you say about their momenta?** They have the same magnitude and opposite directions.

**Which of the two gets more kinetic energy?** The lighter one, in the inverse ratio of the masses.

**Does a rocket need air to push against?** No. It pushes against the gas that it throws out. In air it even works a little worse.

**A shell bursts in flight. What path does the center of mass of the pieces follow?** The same parabola as before, as long as no piece has hit the ground.

**Why does a rocket's acceleration grow while the engine gives the same thrust?** Because it loses mass as the fuel burns.

## What to take away

When a body breaks apart without forces from outside, the momenta of the pieces add up to the momentum it had before. Two pieces of a body at rest fly in opposite directions with equal momenta, and the lighter one takes more of the energy. A rocket throws gas backward and gets thrust $u\,\frac{\Delta m}{\Delta t}$, and its gain in speed depends on the logarithm of the ratio of the masses.
