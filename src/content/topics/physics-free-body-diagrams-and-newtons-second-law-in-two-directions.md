---
title: "Free-Body Diagrams and Newton's Second Law in Two Directions"
level: 4
subject: physics
unit: "B"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The drawing is half of the solution. Isolate one object, draw only the forces that act on it, choose the axes and let two equations do the rest."
---
Two students try the same dynamics problem. One starts to look for a formula. The other draws a box, four arrows and a pair of axes, and writes nothing else for a whole minute. The second will finish first. In dynamics almost every mistake comes before the first equation: a force that doesn't exist, another that is missing, or an angle on the wrong side.

## What is a free-body diagram?

It is a drawing of **one** object, separated from everything else, with all the forces that act **on it**. To find them, ask yourself what touches it.

- **Gravity**, $\vec{F}_g = m\vec{g}$, always, downward. It is the only one here that doesn't need contact.
- For each **surface** that it touches: a normal force $\vec{F}_N$, perpendicular to it and away from it, and maybe friction $\vec{f}$, parallel to it.
- For each **rope**: a tension $\vec{T}$, along the rope and away from the object. Ropes only pull.
- For each **spring**: $\vec{F}_s$, toward the natural length.
- Pushes, air resistance and so on.

Each force must have an owner. If you can't say **who** makes it, it doesn't exist.

![A person in an elevator, and next to it the free-body diagram: a dot with the weight down and the normal force up, of different lengths.](/figures/fbd.svg)

### Which forces must not appear?

- "The force of the motion". An object that slides after being thrown carries no force with it. It has velocity.
- $m\vec{a}$. It is the **result** of the forces, not one more of them.
- The "centripetal force" as an extra. It is a name for the sum of the real forces toward the center.
- The forces that the object makes on others. Those belong in the diagrams of the others.

## How do you write the equations?

Newton's second law is a vector equation, so it is worth two in the plane:

$$
\sum F_x = ma_x \qquad \sum F_y = ma_y
$$

**Choose the axes** so that one of them points along the acceleration. Then the other equation is an equilibrium, and the numbers come out clean.

**Problem 1. The elevator.** A person of 65 kg stands on a scale in an elevator. What does the scale show when it accelerates upward at 1.5 m/s²? And downward?

The scale shows the normal force. Up is positive: $F_N - mg = ma$, so $F_N = m(g + a) = 65 \times 11.3 = 735$ N, as if the person had 75 kg. When it accelerates downward, $F_N = 65 \times 8.3 = 540$ N. In free fall, $a = -g$ and the scale shows zero.

What counts is the direction of the **acceleration** and not that of the motion. An elevator that goes down and brakes accelerates upward, and you feel heavier.

**Problem 2. The air freshener.** A small object of 40 g hangs from a string in a car. When the car accelerates, the string makes an angle of 12° with the vertical. Find the acceleration.

Two forces: weight and tension. Axes: x forward, y upward.

- $y$: $T\cos 12° - mg = 0$
- $x$: $T\sin 12° = ma$

Divide one by the other: $\tan 12° = \frac{a}{g}$, so $a = 9.8 \times 0.2126 = 2.08$ m/s². It doesn't depend on the mass. You have built an accelerometer with a string.

**Problem 3. Two people pull.** A boat of 180 kg on a pond is pulled by two ropes. One pulls with 120 N at 20° to the left of the bow and the other with 90 N at some angle $\beta$ to the right. The water resists with 60 N. For what angle does the boat go straight ahead, and with what acceleration?

Sideways: $120\sin 20° = 90\sin\beta$, so $\sin\beta = 0.456$ and $\beta = 27.1°$. Forward: $120\cos 20° + 90\cos 27.1° - 60 = 180a$, so $a = \frac{112.8 + 80.1 - 60}{180} = 0.738$ m/s².

## Where does the third law come in?

Forces always come in pairs. If A pushes B, B pushes A with the same force in the opposite direction. **They act on different bodies**, so they never cancel in one diagram.

The weight and the normal force on a book on a table are **not** an action-reaction pair. Both act on the book, and they are equal only because it is in equilibrium. The partner of the weight is the force with which the book pulls the Earth. The partner of the normal force is the push of the book on the table.

**Problem 4. Contact.** You push two boxes together, of 6 kg and 4 kg, without friction, with 50 N on the first. $a = \frac{50}{10} = 5$ m/s². The second moves only because the first pushes it: $F = 4 \times 5 = 20$ N. The first receives 50 N forward and 20 N backward: $30 = 6 \times 5$. It works. If you push from the other side, the force between them is 30 N.

## Your turn

**Which forces do you draw in a free-body diagram?** Only those that other bodies make on the object you have isolated, each one with a clear origin.

**A ball flies through the air after leaving your hand. What forces act on it, without air resistance?** Only its weight. The push of your hand ended when the ball lost contact with it.

**How should you place the axes to make a dynamics problem easier?** With one axis along the acceleration. The forces along the other axis then add up to zero.

**An elevator goes down and is braking. Do you feel heavier or lighter?** Heavier, because the acceleration points upward and the normal force is greater than your weight.

**Why don't action and reaction cancel each other?** They act on different bodies, so they never appear in the same free-body diagram.

## What to take away

Isolate one object and draw every force that something else makes on it: gravity, and one or two for each contact. Don't draw $m\vec{a}$ or imaginary forces of motion. Point one axis along the acceleration, split the forces that don't fit and write one equation for each axis. A scale measures the normal force, not the weight. Action and reaction belong to different diagrams.
