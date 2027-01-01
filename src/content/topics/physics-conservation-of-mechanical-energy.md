---
title: "Conservation of Mechanical Energy"
level: 3
subject: physics
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Forget forces and times. Compare the energy at the start with the energy at the end, and the speed appears in one line."
---
A roller coaster car reaches the top of the first hill and is let go. From there on there is no engine. How fast will it go at the bottom of the third loop? With forces it would be a nightmare, because the slope changes at each meter. With energy you only need to know two heights. The path in between doesn't matter.

## What is mechanical energy?

It is the sum of two kinds.

**Kinetic energy** $K$ is that of motion:

$$
K = \frac{1}{2}mv^2
$$

**Potential energy** $U$ is stored in a position. Near the ground, $U_g = mgh$. In a spring, $U_s = \frac{1}{2}kx^2$, where $k$ is the spring constant and $x$ how much it has been stretched or compressed.

$$
E = K + U
$$

### Where do you put the zero of height?

Wherever you like. Only differences of height matter. The lowest point of the problem is usually the most comfortable place, because then there are no negative values.

## When is it conserved?

If only gravity and springs do work, mechanical energy stays the same:

$$
K_1 + U_1 = K_2 + U_2
$$

Energy passes from one form to the other, and the total doesn't change. Forces that are perpendicular to the motion, such as the normal force or the tension of a pendulum, don't matter, since they do no work.

**Example 1. The roller coaster.** It starts almost from rest at 45 m. What speed does it have at a point 10 m high?

$$
mgh_1 = \frac{1}{2}mv^2 + mgh_2 \quad \Rightarrow \quad v = \sqrt{2g(h_1 - h_2)} = \sqrt{2 \times 9.8 \times 35} = 26.2 \text{ m/s}
$$

The mass has disappeared, full or empty car. And there are no hills, slopes or curves in the formula.

![A roller coaster track with three points marked at different heights. Next to each, two bars show how much of the energy is kinetic and how much is potential, always with the same total.](/figures/coaster.svg)

**Example 2. The pendulum.** A ball hangs from a string of 1.5 m. You move it aside until the string makes 40° with the vertical and let it go. How fast does it pass the lowest point?

The height is $h = L - L\cos 40° = 1.5(1 - 0.766) = 0.351$ m. $v = \sqrt{2 \times 9.8 \times 0.351} = 2.62$ m/s. A sketch of the triangle gives you the height. That is the only difficulty.

## How do you include a spring?

**Example 3.** A toy gun compresses a spring with $k = 250$ N/m by 6 cm and fires a ball of 15 g upward. How high does it go? With what speed does it leave?

At first all the energy is in the spring: $\frac{1}{2} \times 250 \times 0.06^2 = 0.45$ J.

- Speed as it leaves (ignoring the 6 cm of height): $\frac{1}{2} \times 0.015v^2 = 0.45$, so $v = 7.75$ m/s.
- Height: $0.015 \times 9.8 \times h = 0.45$, so $h = 3.06$ m.

You can go straight from the beginning to the end without passing through the middle.

## What if there is friction?

Friction takes mechanical energy and turns it into heat. The total energy of the universe is still the same, but the mechanical part decreases:

$$
K_1 + U_1 = K_2 + U_2 + f_k \cdot d
$$

Now the path **does** matter, because a longer one loses more.

**Example 4.** A child of 30 kg goes down a slide 2.5 m high and 5 m long, and arrives at 4 m/s. How much energy was lost? What was the average friction?

$U_1 = 30 \times 9.8 \times 2.5 = 735$ J. $K_2 = \frac{1}{2} \times 30 \times 16 = 240$ J. Lost: 495 J, two-thirds. $f_k = \frac{495}{5} = 99$ N. Warm trousers, and a safe landing: without friction the child would arrive at 7 m/s.

### How do you decide between energy and Newton's laws?

If the question is about speeds, heights and distances, use energy. If it asks for a **time**, an acceleration or a force at one instant, you need Newton. Often you combine them. Energy gives the speed at the bottom of a loop, and then Newton's second law gives the force on the seat.

## Your turn

**What happens to the kinetic energy of a car if its speed triples?** It becomes nine times as large, because it depends on the square of the speed.

**Why doesn't the shape of a slide without friction affect the final speed?** Only gravity does work, and that work depends on the difference in height and not on the path.

**What two quantities does a pendulum exchange all the time?** Kinetic and potential energy. At the bottom the first is greatest, and at the ends the second.

**Where does mechanical energy go when there is friction?** It becomes heat in the surfaces that rub against each other. The total energy is still conserved.

**When is it better to use Newton's laws than energy?** When you need a time, an acceleration or the force at a given moment, because the energy balance doesn't contain them.

## What to take away

Mechanical energy is $K + U$. If only gravity and springs do work, its value at the start equals its value at the end, and neither the path nor the mass matters for the speed. With friction, add the energy lost, $f_k d$, to the final side. Choose the two moments well, write the energies of each, and leave Newton's laws for times and forces.
