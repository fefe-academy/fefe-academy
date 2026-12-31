---
title: "Conservation of Momentum"
level: 4
subject: physics
unit: "C"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Skaters who push each other, cannons that recoil, cars that crash. If nobody pushes from outside, the total momentum at the end is the one there was at the beginning."
---
Two skaters stand face to face, at rest, and push each other. Both move backward. Who has pushed whom? It doesn't matter. The light one leaves faster and the heavy one slower, and if you multiply each mass by its velocity and add them with their signs, the result is exactly zero, as before the push. This accounting never fails, with skaters, with atoms or with galaxies.

## Why is momentum conserved?

When two bodies interact, action and reaction are equal and opposite, and they last the same time. So their impulses are opposite: what one gains, the other loses. If the **external** forces add up to zero,

$$
\sum\vec{p}_{\text{before}} = \sum\vec{p}_{\text{after}}
$$

The internal forces can be huge and it makes no difference. In an explosion or a crash, friction and weight also act. But the event is so short that their impulse is negligible. So the law works **just before** and **just after**.

## How do you apply it on a line?

Choose a positive direction and take care of the signs.

**Problem 1. The cannon.** A cannon of 1,200 kg fires a ball of 8 kg at 150 m/s. With what speed does it recoil? Before: 0. After: $8 \times 150 + 1{,}200v = 0$, so $v = -1.0$ m/s.

Both have the same amount of momentum. But look at the energies: the ball has 90,000 J and the cannon 600 J. With equal momenta, the light body takes almost all the energy, since $K = \frac{p^2}{2m}$.

**Problem 2. The kinds of collision.** A wagon of 10 t at 3 m/s hits another of 15 t at rest.

**If they couple**, it is a **perfectly inelastic** collision, with one common velocity: $10 \times 3 = 25v$, and $v = 1.2$ m/s. The energy goes from 45,000 J to 18,000 J. 60% has turned into heat, noise and dents.

**If it is elastic**, the kinetic energy is conserved too. Together with the momentum, it leads to a shortcut: the relative velocity is reversed, $v_1 - v_2 = -(v_1' - v_2')$.

$$
\begin{cases} 10 \times 3 = 10v_1' + 15v_2' \\ 3 = v_2' - v_1' \end{cases} \quad \Rightarrow \quad v_1' = -0.6, \quad v_2' = 2.4 \text{ m/s}
$$

Check the energy: $\frac{1}{2} \times 10 \times 0.36 + \frac{1}{2} \times 15 \times 5.76 = 1.8 + 43.2 = 45$ kJ.

### What happens if the masses are equal?

In an elastic collision they **exchange** velocities. The ball that arrives stops and the other leaves with all the speed. You have seen it in billiards, and in the row of hanging steel balls that people keep on their desks.

Between both extremes, the **coefficient of restitution** $e = \frac{v_2' - v_1'}{v_1 - v_2}$ measures how elastic a collision is: 1 for elastic, 0 if they stick together. A basketball has about 0.8 with the floor.

## How do you solve it in two dimensions?

Momentum is a vector. It is conserved in x **and** in y.

**Problem 3. The intersection.** A car of 1,500 kg going east at 15 m/s crashes with a van of 2,000 kg going north at 12 m/s. They stick together. Find their velocity after the crash.

- $x$: $1{,}500 \times 15 = 3{,}500v_x$, so $v_x = 6.43$ m/s.
- $y$: $2{,}000 \times 12 = 3{,}500v_y$, so $v_y = 6.86$ m/s.

$v = 9.40$ m/s at 46.8° north of east. The police do this calculation the other way around. They measure the skid marks after the crash, obtain $v$ from the friction, and find how fast each one was going.

![A car coming from the left and a van from below meet at a crossing, and leave together along a diagonal. Beside them, the triangle of their momenta.](/figures/collision-2d.svg)

**Problem 4. The explosion.** A firework of 600 g reaches its highest point, at rest for an instant, and breaks into three pieces. One of 200 g leaves to the east at 30 m/s, another of 100 g to the north at 80 m/s. How does the third move?

Total momentum: zero. $\vec{p}_3 = -(6\,\hat{\imath} + 8\,\hat{\jmath})$ kg·m/s, with a size of 10. Its mass is 300 g: $v = 33.3$ m/s, toward the southwest, at 53.1° south of west.

## What if there is something before or after the collision?

Then work in **stages**. In the collision, only momentum is conserved. Before and after, you can use energy.

**Problem 5. The ballistic pendulum.** A bullet of 10 g gets stuck in a block of 2 kg that hangs from two long strings. The block rises 5 cm. How fast was the bullet?

After the impact, energy: $V = \sqrt{2gh} = \sqrt{0.98} = 0.99$ m/s. During the impact, momentum: $0.010v = 2.010 \times 0.99$, so $v = 199$ m/s.

If you used energy for the whole process, you would get 14 m/s. The impact turns 99.5% of the energy into heat, and only momentum gets through it unharmed.

## Your turn

**When is the momentum of a system conserved?** When the net external force is zero, or when the event is so short that the external impulse can be ignored.

**What is conserved in a collision in which the two bodies stick together?** Only the momentum. Part of the kinetic energy becomes heat and deformation.

**Two balls of the same mass collide elastically on a line, one of them at rest. What happens?** They exchange their velocities: the first stops and the second leaves with the speed that the first had.

**Why does a rifle move backward so much more slowly than its bullet moves forward?** Both have the same amount of momentum, and the rifle has a much greater mass.

**Why can't you use the conservation of energy during the impact of a ballistic pendulum?** The bullet and the block stick together, and most of the kinetic energy becomes heat.

## What to take away

If nobody pushes from outside, the total momentum doesn't change, whatever the internal forces do. Write it with signs on a line and by components in a plane. If the bodies stick together, they share one velocity and energy is lost. If the collision is elastic, add the equation of relative velocities. When there is a rise, a slide or a fall before or after, treat each stage with its own law.
