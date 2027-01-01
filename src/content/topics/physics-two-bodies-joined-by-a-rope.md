---
title: "Two Bodies Joined by a Rope"
level: 3
subject: physics
unit: "B"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A train, a tow truck, two weights over a pulley: when a rope joins two bodies, they share one acceleration and one tension. Two equations are all you need."
---
A locomotive starts to pull sixty cars. Which coupling has the hardest job, the first or the last? Everybody feels that it's the first, and rightly so, since it has to pull fifty-nine cars behind it. But how hard does it pull exactly? The rope, or the coupling, isn't the engine and it isn't the cars. It's in between, and it takes a small trick to ask it how it feels.

## What does a rope do?

An ideal rope has no mass and doesn't stretch. Two things follow.

- **It has the same tension at both ends.** It pulls the body in front backward and the body behind forward, with the same force $T$.
- **Both bodies move together.** They have the same speed and the same acceleration $a$.

A pulley without friction only changes the direction of the rope. The tension is the same on both sides.

## What is the method?

There are two ways, and the best solution uses both.

1. **The whole system at once.** Treat all the bodies as a single one. Inside it, the tensions cancel in pairs, so you only count the forces from outside: $F_{ext} = (m_1 + m_2)\,a$. This gives you the **acceleration**.
2. **One body alone.** Cut the rope in your mind, and draw one of the bodies with the tension on it. This gives you the **tension**.

## How do you use it on a level road?

**Example 1.** A tow truck pulls with 6,000 N. It tows a car of 1,200 kg, and the truck itself has 2,800 kg. Ignore friction. Find the acceleration and the tension of the cable.

1. System: $a = \frac{6{,}000}{2{,}800 + 1{,}200} = 1.5\ \text{m/s}^2$.
2. The car alone: only the cable pulls it. $T = 1{,}200 \times 1.5 = 1{,}800$ N.
3. Check with the truck: $6{,}000 - T = 2{,}800 \times 1.5 = 4{,}200$. So $T = 1{,}800$ N. It agrees.

The cable doesn't feel the 6,000 N. It only feels what it takes to move the car. Many people would have said 6,000.

With friction you just add those forces. If the friction on the truck is 400 N and on the car 200 N, then $a = \frac{6{,}000 - 600}{4{,}000} = 1.35\ \text{m/s}^2$, and for the car $T - 200 = 1{,}200 \times 1.35$, so $T = 1{,}820$ N.

## And with two weights over a pulley?

This is **Atwood's machine**. George Atwood built it in the 1780s to slow down free fall, so that it could be measured with the clocks of his day.

**Example 2.** Masses of 3.0 kg and 2.0 kg hang from a rope over a pulley. What happens?

Choose the direction of motion as positive: the heavy one goes down and the light one goes up.

1. System. Outside forces along the motion: the weight of the 3 kg helps, and the weight of the 2 kg holds back.

$$
a = \frac{(3.0 - 2.0) \times 9.8}{3.0 + 2.0} = 1.96\ \text{m/s}^2
$$

2. The light one alone: $T - 2.0 \times 9.8 = 2.0 \times 1.96$, so $T = 23.5$ N.
3. Check with the heavy one: $3.0 \times 9.8 - T = 3.0 \times 1.96$, so $T = 23.5$ N.

![Two machines. On the left, masses of 3 and 2 kilograms hang from a rope over a pulley, with the tension up and the weight down on each. On the right, a cart on a table is joined by a rope over a pulley to a hanging weight.](/figures/twobodies.svg)

Look at the tension. It lies **between** the two weights, 19.6 N and 29.4 N. It has to. The light one is pulled up, so $T$ is more than its weight. The heavy one falls, so $T$ is less than its weight. This is an excellent check.

## What about a cart and a hanging weight?

**Example 3.** A 4.0 kg cart on a level table, with a friction of 5.0 N, is joined over a pulley to a hanging mass of 1.0 kg.

1. System: the hanging weight pulls with 9.8 N and the friction holds back. $a = \frac{9.8 - 5.0}{4.0 + 1.0} = 0.96\ \text{m/s}^2$.
2. Cart alone: $T - 5.0 = 4.0 \times 0.96$, so $T = 8.8$ N.

The weight of the cart doesn't appear along the motion. The table takes care of it. But its **mass** counts, because it has to be accelerated as well.

Many people think that $T$ equals the hanging weight, 9.8 N. That would be true only if nothing accelerated. If the tension were 9.8 N, the hanging mass would have no resultant, and it wouldn't start to move.

## Where are the traps?

- **Don't count the tension in the system.** It's an internal force, and its two ends cancel.
- **Choose one positive direction that follows the rope**, around the pulley. Down for one body can be up for the other.
- **If you get a negative acceleration,** it goes the other way. With friction, do the sum again, because friction has to change its direction too.
- **If the pull isn't larger than the greatest friction,** nothing moves at all.

## Your turn

**What do two bodies joined by a rope have in common?** The size of their velocity and acceleration, and the tension of the rope between them.

**Why doesn't the tension appear when you take the system as a whole?** Because it pulls one body forward and the other back with the same force, so inside the system it cancels.

**How do you find the tension once you know the acceleration?** Look at one of the bodies alone and apply $F_{net} = m\,a$ to it.

**Two masses hang from a pulley. Between which values must the tension lie?** Between the two weights.

**Which coupling of a train pulls hardest?** The first one behind the engine, because it has to accelerate all the cars.

## What to take away

Two bodies joined by a rope have the same acceleration. Take them as one body to find it, using only the outside forces. Then look at one of them alone to find the tension. The tension is neither the force of the engine nor the hanging weight, and the other body gives you a check.
