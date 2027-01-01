---
title: "Work and Power"
level: 3
subject: physics
unit: "F"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Holding a heavy bag tires you, and yet you do no work. Learn what work means in physics, how the angle matters and why power is what you pay for."
---
You carry a suitcase of 20 kg along a flat corridor for 100 meters. Your arm hurts. How much work have you done on the suitcase? According to physics, zero. That sounds like an insult. But physics doesn't measure effort or tiredness. It measures how much energy a force passes to an object, and you haven't given that suitcase any.

## What is work?

A force does **work** when its point of application moves along its direction:

$$
W = F \cdot d \cdot \cos\theta
$$

It is measured in joules: $1 \text{ J} = 1 \text{ N}\cdot\text{m}$. It is about what you need to raise a small apple one meter. The angle $\theta$ is between the force and the displacement, and it decides everything.

| Angle | $\cos\theta$ | Work | Example |
| --- | --- | --- | --- |
| 0° | 1 | positive, maximum | you push a cart forward |
| between 0° and 90° | positive | positive | you pull a sled with a tilted rope |
| 90° | 0 | zero | the normal force; the weight on a flat path |
| 180° | −1 | negative | friction on something that slides |

**Positive** work gives energy to the object. **Negative** work takes it away. Your arm pulls the suitcase upward while it moves horizontally: 90°, zero work.

**Example 1.** You pull a sled 30 m with a force of 80 N at 25° above the ground. $W = 80 \times 30 \times \cos 25° = 2{,}175$ J.

## How do you find the total work?

Calculate the work of each force and add them. Or find the net force and multiply it by the displacement. Both give the same result.

**Example 2.** The sled has a mass of 40 kg, and $\mu_k = 0.15$. Find the work of each force and the total.

- Weight and normal: 0, because they are perpendicular to the displacement.
- Your pull: 2,175 J.
- Friction: $F_N = 392 - 80\sin 25° = 358.2$ N, $f_k = 53.7$ N, $W_f = -53.7 \times 30 = -1{,}612$ J.

The total is $563$ J. That energy is now in the motion of the sled. If it started from rest, $\frac{1}{2}mv^2 = 563$ gives $v = 5.3$ m/s.

### What is the work to raise something?

If you lift a mass $m$ to a height $h$ slowly, your force equals the weight: $W = mgh$. The path doesn't matter. Up the stairs, along a ramp without friction or straight up with a rope, the work against gravity is the same.

If the force **changes** along the way, draw it against the position. The work is the **area** under the graph. For a spring that you stretch, the graph is a triangle, and its area is $\frac{1}{2}kx^2$.

![A graph of force against position, with the area under the line shaded and labeled as work. On the left a constant force gives a rectangle, on the right a spring gives a triangle.](/figures/work-area.svg)

## What is power?

Two people climb to the fifth floor with the same bag. One takes a minute and the other three. They do the same work, but not at the same rate. **Power** is the work done per unit of time:

$$
P = \frac{W}{t}
$$

It is measured in **watts**: $1 \text{ W} = 1 \text{ J/s}$. Since $W = F \cdot d$, dividing by the time gives $P = F \cdot v$.

**Example 3.** A person of 65 kg goes up 12 m of stairs in 20 s. $P = \frac{65 \times 9.8 \times 12}{20} = 382$ W. You can keep that up for a short time. Over hours, a trained person can hold about 100 to 200 W, a light bulb or two of the old kind.

**Example 4.** A car at a constant 108 km/h has to overcome a total resistance of 600 N. $P = 600 \times 30 = 18{,}000$ W = 18 kW. At constant speed the net force is zero, and the engine works only against the resistance. As the resistance of the air grows with the square of the speed, the power it needs grows with the **cube**.

### Is a kilowatt-hour a power?

It is an **energy**, power times time: $1 \text{ kWh} = 1{,}000 \text{ W} \times 3{,}600 \text{ s} = 3.6 \times 10^6$ J. The electric company charges for energy. A heater of 2 kW during 3 hours uses 6 kWh. In car catalogs you may find the horsepower, 1 hp = 746 W.

## What is efficiency?

No machine uses all the energy it receives:

$$
\eta = \frac{\text{useful energy}}{\text{energy supplied}} = \frac{P_{\text{useful}}}{P_{\text{supplied}}}
$$

**Example 5.** A motor of 1.5 kW raises 250 kg at a constant 0.45 m/s. The useful power is $2{,}450 \times 0.45 = 1{,}103$ W, and $\eta = \frac{1{,}103}{1{,}500} = 73.5\%$. The rest becomes heat.

## Your turn

**You hold a heavy box without moving. How much work do you do on it?** None, because there is no displacement. Your muscles spend energy, but the box doesn't receive any.

**When is the work of a force negative?** When it opposes the displacement, with an angle greater than 90°, as friction does. It takes energy away from the object.

**Two cranes raise the same load to the same height, one in half the time. What do they have in common and what is different?** The work is the same. The fast crane has twice the power.

**What does your electricity bill measure, power or energy?** Energy, in kilowatt-hours. It is the power of each device multiplied by the time that it is on.

**Why does the normal force do no work on a box that slides?** It is perpendicular to the displacement, and the cosine of 90° is zero.

## What to take away

Work is $Fd\cos\theta$: positive if the force helps the motion, negative if it opposes it, and zero if it is perpendicular. The total work is the sum of the works of all the forces, and it goes into the motion of the object. Power is work per second, or force times speed. The kilowatt-hour measures energy, and the efficiency compares what you use with what you pay for.
