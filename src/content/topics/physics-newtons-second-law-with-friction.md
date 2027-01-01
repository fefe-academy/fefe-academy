---
title: "Newton's Second Law with Friction"
level: 3
subject: physics
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You push a box and it doesn't move. You push harder and suddenly it slides. Put friction into Newton's second law and calculate what happens."
---
Push a heavy sofa. At first, nothing. You push harder, still nothing. Then it gives way all at once, and now it is easier to keep it moving than it was to start it. You have just discovered, with your arms, that there are two kinds of friction. In this lesson we will put numbers on them.

## What does friction depend on?

Friction appears where two surfaces touch, and it opposes the sliding between them. It depends on two things: which materials are touching, and how hard they press against each other. That second force is the **normal force**, $F_N$, perpendicular to the surface.

$$
f_k = \mu_k F_N
$$

The number $\mu_k$ is the **coefficient of kinetic friction**. The letter is the Greek mu. Before the object moves, friction is **static**. It adjusts itself to your push up to a limit:

$$
f_s \leq \mu_s F_N
$$

| Surfaces | $\mu_s$ | $\mu_k$ |
| --- | --- | --- |
| rubber on dry asphalt | 0.9 | 0.7 |
| wood on wood | 0.5 | 0.3 |
| steel on steel | 0.7 | 0.5 |
| ski on snow | 0.10 | 0.05 |

These are typical values. Dust, water or polish change them a lot.

### Is the normal force always equal to the weight?

It is on a horizontal floor when all the other forces are horizontal. In any other case you have to calculate it. If you pull upward a little, the floor presses less. If you push down, it presses more.

## How do you solve these problems?

1. Draw the object alone with **all** its forces: weight, normal, applied forces, friction.
2. Perpendicular to the motion: $\sum F_y = 0$. This gives $F_N$.
3. Calculate the friction with $F_N$.
4. Along the motion: $\sum F_x = ma$. This gives the acceleration.

**Example 1.** You push a box of 20 kg with a horizontal force of 90 N. $\mu_s = 0.4$ and $\mu_k = 0.3$. Does it move? With what acceleration?

$F_N = mg = 196$ N. The limit of static friction is $0.4 \times 196 = 78.4$ N. You push with more, so it moves.

Once it slides, $f_k = 0.3 \times 196 = 58.8$ N, and

$$
90 - 58.8 = 20a \quad \Rightarrow \quad a = 1.56 \text{ m/s}^2
$$

And if you pushed with 50 N? The box wouldn't move, and friction would be exactly 50 N. Static friction isn't $\mu_s F_N$. That is only its **maximum**.

**Example 2. Pulling at an angle.** Now you pull the same box with a rope and 90 N at 30° above the horizontal. $\mu_k = 0.3$. Find the acceleration.

![A box on the floor with its forces: the weight down, the normal force up, friction to the left, and a rope that pulls at 30 degrees above the horizontal.](/figures/box-rope.svg)

- Vertical: $F_N + 90\sin 30° = 196$, so $F_N = 151$ N.
- Friction: $0.3 \times 151 = 45.3$ N.
- Horizontal: $90\cos 30° - 45.3 = 20a$, so $a = \frac{77.9 - 45.3}{20} = 1.63$ m/s².

You use the same force, and yet the box accelerates more, because the rope lifts it a little and friction decreases. If you **pushed** downward at 30°, $F_N$ would be 241 N, friction 72.3 N, and the box would hardly move.

## How does friction stop things?

**Example 3.** A hockey puck slides on the ice at 12 m/s. $\mu_k = 0.08$. How far does it go?

The only horizontal force is friction, against the motion: $-\mu_k mg = ma$, so

$$
a = -\mu_k g = -0.08 \times 9.8 = -0.784 \text{ m/s}^2
$$

The mass has disappeared. A heavy puck and a light one stop in the same distance: $\Delta x = \frac{12^2}{2 \times 0.784} = 91.8$ m.

With a car whose wheels are locked it is the same. $\mu_k = 0.7$ gives a deceleration of 6.9 m/s², and that is the source of the value that you used for braking. If the wheels keep rolling, **static** friction acts, which is larger. That is why modern brakes prevent the wheels from locking.

### Is friction always bad?

Without it you couldn't walk. Your foot pushes the ground backward, and friction pushes you forward. A car accelerates for the same reason. Friction opposes the **sliding** of the surfaces, not the motion of the person. On perfect ice you couldn't take a single step.

## Your turn

**What is the difference between static and kinetic friction?** Static friction acts before the object slides and adapts to the push up to a maximum. Kinetic friction acts during the sliding and is almost constant.

**You push a box with 30 N and it doesn't move. How large is the friction?** 30 N, the same as your push. The box is in equilibrium, whatever the maximum possible value is.

**Why does it help to pull a sled with the rope tilted upward?** The vertical part of the pull reduces the normal force, and with it the friction.

**Which stops first on the same floor at the same initial speed, a full box or an empty one?** Both travel the same distance. The mass cancels in $a = -\mu_k g$ if the surfaces are the same.

**What force makes you move forward when you walk?** The friction of the ground on your shoe. You push backward, and it pushes you forward.

## What to take away

Friction is proportional to the normal force. Before sliding it adapts to the push, up to $\mu_s F_N$, and during the sliding it is $\mu_k F_N$. Draw all the forces, find the normal force from the perpendicular direction, then the friction, and at the end the acceleration. The normal force isn't always the weight. An object that slides freely slows down at $\mu_k g$, whatever its mass.
