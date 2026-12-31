---
title: "Lenz's Law: Which Way the Current Flows"
level: 5
subject: physics
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Induced currents are contrary by nature. Whatever changes, they push back. Learn a four-step method that always gives the right direction."
---
Drop a strong magnet down a thick copper pipe. Copper isn't magnetic. If you bring the magnet close, nothing pulls. And yet it falls slowly, like a leaf in the air, and takes seconds to come out. A piece of plastic of the same size drops through at once. Something inside the pipe is holding the magnet back, and it only exists while the magnet moves.

## What does Lenz's law say?

*The induced current has the direction that opposes the **change** of flux that produces it.*

That is the meaning of the minus sign in $\mathcal{E} = -N\frac{d\Phi_B}{dt}$. Read it carefully. It opposes the **change**, not the field. If the flux grows, the induced current makes a field against it. If the flux shrinks, it makes one in its favor, to hold it up.

### Why does it have to be so?

Because of energy. Imagine that it were the other way around. A small approach of a magnet would induce a current that would attract it. It would come closer, faster, and induce more current, which would attract it more. You would get motion and electricity for nothing. Nature charges for it: to induce a current you have to **push** against a resistance, and your work becomes electric energy.

## What is the method?

1. In which **direction** does the external field cross the loop?
2. Does its flux **grow or shrink**?
3. The induced field goes **against** it if it grows, and **along** it if it shrinks.
4. With your right hand: thumb along the induced field **inside** the loop, and your fingers show the current.

![Four drawings of a magnet and a loop: north pole approaching, north pole leaving, south pole approaching and south pole leaving, each with the direction of the induced current seen from the magnet.](/figures/lenz.svg)

**Problem 1.** The north pole of a magnet approaches a loop from the right. In which direction does the current flow, seen from the magnet?

1. The field comes out of the north pole, toward the left.
2. The flux grows.
3. The induced field goes to the right, toward the magnet.
4. Seen from the magnet, that field comes toward you, so the current goes **counterclockwise**.

The face of the loop toward the magnet has become a **north** pole and repels it. If the magnet moves away, the current is reversed, the face becomes a south pole and attracts it. In both cases, the loop opposes the motion. That gives you a quick check.

That is what happens in the pipe. Below the magnet, the rings of copper see it arrive and repel it. Above, they see it leave and attract it. Both hold it back.

**Problem 2. Two coils.** Two coils face each other. The first is connected to a battery. What happens in the second when you (a) close the switch, (b) leave it closed, (c) open it?

(a) The flux grows from zero: a current in the **opposite** direction to that of the first. (b) Constant flux: nothing. (c) The flux disappears: a current in the **same** direction as the first had. In both (a) and (c) it lasts an instant.

**Problem 3. Leaving a field.** A square loop moves to the right and leaves a region where the field goes into the paper. The flux into the paper shrinks. The induced current must make a field **into** the paper: **clockwise**. While the loop is completely inside, there is no current, although it moves. The flux doesn't change.

## What force appears?

**Problem 4. The bar on the rails.** A bar of 25 cm slides at 4 m/s on horizontal rails joined by a resistance of 0.5 Ω, in a vertical field of 0.8 T. (a) Find the emf and the current. (b) What force do you need to keep the speed constant? (c) Compare the powers.

(a) $\mathcal{E} = 0.8 \times 0.25 \times 4 = 0.8$ V, $I = 1.6$ A.

(b) The current in the bar feels a magnetic force $F = I\ell B = 1.6 \times 0.25 \times 0.8 = 0.32$ N. By Lenz, it goes **against** the motion. You have to pull with 0.32 N.

(c) You give $Fv = 0.32 \times 4 = 1.28$ W. The resistance takes $I^2R = 2.56 \times 0.5 = 1.28$ W. **The same.** Your work has become electricity and then heat, down to the last joule.

If you let go of the bar, that force slows it down. As it is proportional to the speed, it fades away as the bar stops. That is how the **magnetic brakes** of roller coasters and some trains work. There is no contact and no wear. They have one drawback: they can't hold a vehicle at rest.

**Problem 5. The falling bar.** Now the rails are vertical and the bar, of 10 g, falls with a horizontal field. What is its final speed, with the same data? It stops accelerating when $\frac{B^2\ell^2v}{R} = mg$: $v = \frac{0.098 \times 0.5}{0.04} = 1.2$ m/s. It falls at a constant speed, like a parachutist, and like the magnet in the pipe.

### What are eddy currents?

In a solid piece of metal, the currents close by themselves in whirls. They heat the pan on the induction stove and brake the disc of a train. In a transformer they are a nuisance, so its core is made of thin insulated sheets, which cut their path.

## Your turn

**What exactly does an induced current oppose?** The change of the magnetic flux, not the field itself. If the flux decreases, the induced field supports it.

**A south pole moves away from a loop. What pole does the near face of the loop form?** A north pole, which attracts the south pole of the magnet and tries to hold it back.

**A loop moves inside a uniform field without leaving it or turning. Is there a current?** There isn't. The flux through the loop stays the same, so nothing is induced.

**Where does the energy of the induced current come from?** From the work done by whoever moves the magnet or the loop against the magnetic force that opposes them.

**Why does a magnet fall slowly through a copper pipe?** Its motion induces currents in the copper whose fields repel it from below and attract it from above.

## What to take away

The induced current opposes the change of flux. Find the direction of the external field, decide whether the flux grows or shrinks, point the induced field against the growth or in support of what is lost, and use your right hand. A check: the magnetic force always tries to stop the motion that causes the induction. The mechanical work you do against it equals the electric energy produced.
