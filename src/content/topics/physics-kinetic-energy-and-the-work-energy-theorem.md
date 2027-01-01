---
title: "Kinetic Energy and the Work-Energy Theorem"
level: 4
subject: physics
unit: "E"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Add the work of all the forces and you know how the speed changes. One theorem replaces the acceleration and the time in many problems."
---
A bullet enters a tree and stops after 8 cm. With what force did the wood hold it? You could look for the acceleration and then use Newton. There is a shorter way. The bullet brought a certain amount of energy, and the wood took it all in 8 centimeters. Divide one by the other. This lesson turns that intuition into a theorem that always works.

## Where does kinetic energy come from?

Start with Newton's second law and multiply by the displacement. The net force is $ma$, so

$$
W_{\text{net}} = \int ma\,dx = \int m\frac{dv}{dt}\,dx = \int_{v_1}^{v_2} mv\,dv = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2
$$

We have used $\frac{dx}{dt} = v$. The quantity $\frac{1}{2}mv^2$ has appeared on its own. We call it **kinetic energy**, $K$:

$$
W_{\text{net}} = \Delta K
$$

This is the **work-energy theorem**. The total work of **all** the forces equals the change of kinetic energy. It is valid for constant and changing forces, with friction and without it, on straight and curved paths.

If the net work is positive, the object speeds up. If it is negative, it slows down. If it is zero, it ends with the same speed as at the start.

## How do you use it?

1. Choose the start and the end.
2. List all the forces and calculate the work of each.
3. Set the sum equal to $\Delta K$.

**Problem 1. The bullet.** 9 g at 350 m/s, stopped in 8 cm. $\Delta K = -\frac{1}{2} \times 0.009 \times 350^2 = -551$ J. The only work is that of the wood: $-F \times 0.08 = -551$, so $F = 6{,}890$ N on average, the weight of 700 kg.

**Problem 2. Braking distance.** A car brakes with $\mu_k = 0.7$. $-\mu_k mg\,d = -\frac{1}{2}mv^2$ gives $d = \frac{v^2}{2\mu_k g}$. The mass disappears, and the square of the speed is in plain sight.

**Problem 3. With several forces.** A box of 15 kg starts from rest and is pulled 4 m up a slope. The net work, calculated in the previous lesson, is 84.9 J. Its speed is $v = \sqrt{\frac{2 \times 84.9}{15}} = 3.36$ m/s.

### What can it do that Newton's law can't do easily?

Problems with a **changing** force. The acceleration changes at every point, and the equations of constant acceleration are useless. The area under the force is still the work.

**Problem 4. The arrow.** To draw a bow, the force grows from 0 to 180 N along 60 cm. It then drops as in an ideal spring. With what speed does an arrow of 25 g leave, if 75% of the work goes to it?

$W = \frac{0.6 \times 180}{2} = 54$ J. $\frac{1}{2} \times 0.025v^2 = 0.75 \times 54 = 40.5$, so $v = 56.9$ m/s, over 200 km/h.

**Problem 5. The variable resistance.** A boat of 400 kg moves at 6 m/s and stops the engine. The water resists with $F = 50v$. How far does it go?

Here the force depends on the speed. Go back to the derivation: $mv\,dv = -50v\,dx$. The $v$ cancels: $m\,dv = -50\,dx$, and $\Delta x = \frac{400 \times 6}{50} = 48$ m. This time it is better to integrate than to use the final formula.

## What does the square of the speed mean?

With twice the speed there is four times the energy, and four times as much to be done to stop. From 0 to 10 m/s and from 10 to 20 m/s you gain the same speed, but the second change costs **three** times as much energy: $\frac{1}{2}m(400 - 100)$ against $\frac{1}{2}m \times 100$.

![A graph of kinetic energy against speed, a parabola. Two equal steps of speed are marked, and the second one climbs three times as much as the first.](/figures/kinetic.svg)

A crash at 120 km/h isn't 20% worse than one at 100. It is $\left(\frac{120}{100}\right)^2 = 1.44$, 44% worse. A crash at 50 km/h is like falling from a third floor: $h = \frac{v^2}{2g} = \frac{13.9^2}{19.6} = 9.8$ m.

### Does kinetic energy depend on who is looking?

It does. For someone sitting beside it, a suitcase on a train has none. Seen from the platform, it has a lot. Work also depends on the observer, because the displacement does. The theorem is true for each observer who isn't accelerating, with their own numbers.

## When should you use each method?

| If they ask for… | Use |
| --- | --- |
| a time, an acceleration, a force at one instant | Newton's second law |
| a speed after a distance, with several forces | work-energy theorem |
| a speed between two heights without friction | conservation of energy |
| what happens in a collision | momentum |

## Your turn

**Which forces must you include in the work-energy theorem?** All of them: gravity, friction, pushes, tensions and springs. The net work is the sum of their works.

**What do you know about an object if the net work on it is zero?** It has the same speed at the end as at the start, although it may have changed direction.

**How many times more energy does a car have at 120 km/h than at 40 km/h?** Nine times, because the speed is triple and the kinetic energy depends on its square.

**Why does the theorem work when the force isn't constant?** It comes from integrating Newton's second law along the path, and the integral adds up a force that may change at each point.

**Can kinetic energy be negative?** It can't, since the mass and the square of the speed are never negative. Its change can.

## What to take away

The work of all the forces together equals the change in kinetic energy, $\frac{1}{2}mv^2$. Choose a start and an end, add the works with their signs, and you get the speed without going through the acceleration or the time. If a force changes, its work is an area or an integral. The square of the speed explains why braking distances and the damage of a crash grow so fast.
