---
title: "Two Parallel Wires"
level: 5
subject: physics
unit: "C"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two wires side by side attract or repel each other. Work through the force, the points with zero field, and the definition that the ampere had for seventy years."
---
Put two cables side by side and send a large current through both in the same direction. They move toward each other. Nobody has charged them, and they aren't magnets. In 1820, soon after he heard about Ørsted's compass, Ampère showed this effect in public. From that attraction came the unit of electric current that the world used until 2019.

## Why do they pull each other?

One step at a time. Wire 1 creates a field at the place where wire 2 is. Wire 2 carries a current, so that field pushes it.

$$
B_1 = \frac{\mu_0I_1}{2\pi d} \qquad F_{12} = I_2\ell B_1
$$

$$
\frac{F}{\ell} = \frac{\mu_0I_1I_2}{2\pi d}
$$

**Direction.** Two vertical wires have currents upward. The first, on the left, creates on the second a field into the paper. $\vec{\ell} \times \vec{B}$ is up × into the paper, which points to the **left**. It pulls it toward itself.

- Currents in the **same** direction: they **attract**.
- **Opposite** directions: they **repel**.

It is the other way around from charges. By the third law, both feel the same force, even if one carries ten times more current.

![Two pairs of parallel wires. In the first pair the currents go the same way and the arrows of the forces point inward. In the second they go opposite ways and the arrows point outward.](/figures/parallel-wires.svg)

**Problem 1.** Two cables 5 cm apart carry 200 A each in opposite directions. $\frac{F}{\ell} = 2 \times 10^{-7} \times \frac{4 \times 10^4}{0.05} = 0.16$ N/m. In a short circuit, with 20,000 A, it would be 10,000 times larger, 1,600 N on each meter. The supports in power stations are built to withstand that instant.

**The ampere.** If the wires are 1 m apart and each carries 1 A, the force is $2 \times 10^{-7}$ N per meter. That was the definition of the ampere until 2019. Now it is defined by fixing the charge of the electron.

## Where is the field zero?

**Problem 2.** Wires $A$ and $B$, 30 cm apart, carry 4 and 8 A. Find the points with zero field if the currents have (a) the same direction, (b) opposite directions.

**Same direction.** Between them the fields are opposed: $\frac{4}{x} = \frac{8}{30 - x}$, $x = 10$ cm from $A$.

**Opposite.** Between them the fields add up, so the point lies outside, next to the **smaller**: $\frac{4}{x} = \frac{8}{30 + x}$, $x = 30$ cm on the outer side of $A$.

Notice that there are no squares. The field of a wire goes as $\frac{1}{r}$, not as $\frac{1}{r^2}$.

## What about three wires?

**Problem 3.** Three parallel wires go through the corners of an equilateral triangle with sides of 10 cm. Each carries 15 A in the same direction. Find the force per meter on one of them.

Each of the other two attracts it with $2 \times 10^{-7} \times \frac{225}{0.1} = 4.5 \times 10^{-4}$ N/m. The two forces make 60°: $2 \times 4.5 \times 10^{-4}\cos 30° = 7.8 \times 10^{-4}$ N/m, toward the center.

And if one of the other two carries its current the other way? One attracts and the other repels. The forces make 120° and their sum is $4.5 \times 10^{-4}$ N/m, parallel to the line that joins those two.

**Problem 4. Where do you put the third?** A wire $C$ is placed between $A$ and $B$ of problem 2, in the case of equal directions, at the point with zero field. What force does it feel? None, whatever its current. Is the equilibrium stable? If $C$ carries its current in the same direction as the others and moves toward $A$, the attraction of $A$ grows and pulls it farther. Unstable. If it carries it in the opposite direction, both repel it, and it is stable along that line.

## How do you combine it with mechanics?

**Problem 5. A floating wire.** A wire of 20 g/m has to float 1 cm above another that is fixed to the table and carries the same current in the opposite direction. What current do they need?

$$
\frac{\mu_0I^2}{2\pi d} = \lambda g \quad \Rightarrow \quad I = \sqrt{\frac{0.020 \times 9.8 \times 0.01}{2 \times 10^{-7}}} = 99 \text{ A}
$$

If it comes down a little, the repulsion grows and pushes it up again: vertically it is stable.

**Problem 6. The wire and the loop.** A square loop with sides of 10 cm and 2 A lies on the same plane as a long wire with 25 A, with its nearest side 5 cm away and parallel. The current in that side has the same direction as in the wire. Find the net force.

Near side: attraction, $2 \times 10^{-7} \times \frac{25 \times 2 \times 0.1}{0.05} = 2 \times 10^{-5}$ N. Far side, at 15 cm with an opposite current: repulsion, $6.67 \times 10^{-6}$ N. The other two cancel each other. Net: $1.33 \times 10^{-5}$ N toward the wire. In a field that **isn't uniform**, a loop does feel a net force. That is how a magnet attracts iron.

## Your turn

**Two parallel wires carry currents in the same direction. What do they do?** They attract each other, because each lies in the field of the other and is pushed toward it.

**One wire carries 10 A and the other 1 A. Which feels the greater force per meter?** Both feel the same. The product of the currents appears in both forces, as the third law demands.

**Where is the field of two wires zero if their currents have opposite directions?** On the line that crosses both, outside, on the side of the smaller current.

**What happens to the force between two wires if you double both currents and the distance?** It doubles: the product of the currents is multiplied by 4 and the distance divides by 2.

**Why does a loop near a long wire feel a net force?** The field isn't uniform. The near side is in a stronger field than the far side, and the forces don't cancel.

## What to take away

One wire creates a field and the other, with its current, is pushed by it. The force per meter is $\mu_0I_1I_2/(2\pi d)$, an attraction for equal directions and a repulsion for opposite ones. With equal directions the field is zero between them, nearer to the smaller current, and with opposite ones it is zero outside. The field goes as $1/r$, without a square. With three wires, add forces as vectors.
