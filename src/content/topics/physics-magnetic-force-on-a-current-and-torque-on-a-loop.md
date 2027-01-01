---
title: "Magnetic Force on a Current and Torque on a Loop"
level: 5
subject: physics
unit: "C"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "If a magnetic field pushes moving charges, it pushes wires too. From that push come electric motors, speakers and the needle of a compass."
---
In 1821 Michael Faraday hung a wire so that its tip dipped into a dish of mercury with a magnet in the middle. He connected a battery, and the wire began to turn around the magnet, and it didn't stop. It was the first electric motor, a toy with no use. Two centuries later its descendants move trains, washing machines, elevators and the fan of your computer.

## What force acts on a wire?

A current is charge in motion. Add the force on all the charges in a straight piece of length $\ell$:

$$
\vec{F} = I\,\vec{\ell} \times \vec{B}
$$

The vector $\vec{\ell}$ has the length of the wire and the direction of the **current**. The size is $F = I\ell B\sin\theta$. If the wire is parallel to the field, there is no force. The current is by convention the motion of positive charges, so the right-hand rule works without changes.

**Problem 1.** A wire of 40 cm carries 5 A to the east in a field of 0.2 T toward the north. $F = 5 \times 0.4 \times 0.2 = 0.4$ N. East × north = up.

**Problem 2. The wire that floats.** What current must flow through a horizontal wire with a mass of 12 g per meter so that it floats in a horizontal field of 0.05 T perpendicular to it? $I\ell B = mg$: $I = \frac{0.012 \times 9.8}{0.05} = 2.35$ A.

### What if the wire isn't straight?

In a **uniform** field, the force on a curved wire is that on the straight segment that joins its ends. So on a **closed** loop the total force is **zero**. That doesn't mean that nothing happens to it.

## What happens to a loop?

Put a rectangular loop of sides $a$ and $b$ in a uniform field parallel to its plane. On the two sides perpendicular to the field act forces $IbB$, equal and opposite, but not on the same line. They form a **couple**, and the loop turns.

![A rectangular loop between the poles of a magnet. On two opposite sides the forces point up and down and make it turn around its axis.](/figures/loop-torque.svg)

The torque is

$$
\vec{\tau} = \vec{m} \times \vec{B} \qquad \vec{m} = NI\vec{A}
$$

$\vec{m}$ is the **magnetic moment**. $N$ is the number of turns and $\vec{A}$ the area vector, normal to the loop. If you curl the fingers of your right hand with the current, your thumb gives its direction. $\theta$ is measured from the **normal**.

- $\theta = 90°$, with the loop's plane parallel to the field: the torque is greatest.
- $\theta = 0$, with the loop perpendicular to the field: no torque. Stable equilibrium.

The loop turns until its magnetic moment points along the field. A compass needle does exactly the same. In fact, inside a magnet there are countless tiny magnets, the electrons of its atoms, most of them pointing the same way.

**Problem 3.** A coil of 50 turns, 4 cm × 6 cm, carries 0.8 A in a field of 0.3 T. Find its magnetic moment and the torque when its **plane** makes 30° with the field.

$m = 50 \times 0.8 \times 0.0024 = 0.096$ A·m². The normal makes 60° with the field: $\tau = 0.096 \times 0.3\sin 60° = 0.0249$ N·m.

## How does this become a motor?

As the loop reaches the equilibrium position, it would stop there. The trick is to reverse the current at that exact moment. A **commutator**, a ring cut in two halves that rub against fixed contacts, does it by itself. Then the equilibrium becomes unstable and the loop goes on for another half turn. And again.

A real motor has many coils at different angles, so that some coil is always near its best position, and the push is smooth.

A **loudspeaker** uses the same force in a straight line. The current of the music passes through a coil in the field of a magnet, and the coil pushes a paper cone back and forth. An old needle **ammeter** uses the torque: a spring balances it, and the angle shows the current.

**Problem 4. The rail.** A bar of 100 g and 25 cm rests on two horizontal rails, with $\mu_s = 0.2$. A field of 0.8 T is vertical. What current moves it? $I\ell B = \mu_smg$: $I = \frac{0.196}{0.2} = 0.98$ A. With enormous currents, this device throws projectiles at several kilometers per second.

**Problem 5. On a slope.** The rails are now tilted 20° and have no friction, and the field is still vertical. The force is horizontal. For the bar to stay at rest: $I\ell B\cos 20° = mg\sin 20°$, so $I = \frac{0.98\tan 20°}{0.2} = 1.78$ A. It is the same as a horizontal push on an inclined plane.

## Your turn

**When does a magnetic field make no force on a wire with a current?** When the wire is parallel to the field, because then the vector product is zero.

**What is the total force on a closed loop in a uniform field?** Zero. The forces on its sides cancel, although they can form a couple that turns it.

**In what position is the torque on a loop greatest?** When its plane is parallel to the field, so that its normal is at 90° to it.

**What is a commutator for in a motor?** It reverses the current in the coil every half turn, so that the torque always pushes in the same direction.

**What does the magnetic moment of a loop tend to do in a field?** It tends to line up with the field, like a compass needle.

## What to take away

A wire with a current in a magnetic field feels $I\vec{\ell} \times \vec{B}$. A closed loop in a uniform field feels no net force, but it does feel a torque $\vec{m} \times \vec{B}$, with $\vec{m} = NI\vec{A}$ perpendicular to its plane. The torque turns the loop until $\vec{m}$ points along the field. A motor reverses the current at that moment to keep it turning. In problems, the magnetic force is one more force in the diagram.
