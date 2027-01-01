---
title: "Dynamics Problems from Start to Finish"
level: 4
subject: physics
unit: "B"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Six problems that mix ropes, slopes, friction and curves. The method is the same in all of them, and you only have to trust it until the end."
---
Professional pilots have been flying for years, and still they read from a list before every takeoff. Fuel, flaps, doors. It looks silly until you learn why it exists. In 1935, the best bomber of its time crashed on a test flight because two excellent pilots had forgotten one lever. The checklist was invented after that. People who are good at dynamics have a checklist as well, and they don't skip it when a problem looks easy.

## The checklist

1. **Draw** the situation, large enough to write in it.
2. **Cut out** each body and draw the forces on it, one by one. Who exerts this one? If you can't name the body, the force doesn't exist.
3. **Choose axes** for each body, one of them along its acceleration.
4. **Write** $\sum F = ma$ for each axis and each body. Across the motion, the sum is zero.
5. **Link** the bodies: the same rope means the same tension and the same size of acceleration.
6. **Solve** with letters, and put the numbers in at the end.
7. **Check** the units, the sign, and a special case, such as an angle of zero or no friction.

The forces that appear are always the same few: the weight $mg$, the normal force $F_N$, the tension $T$, friction $f$, a spring and someone's push. Remember that $F_N$ isn't always $mg$, and that static friction isn't always $\mu_sF_N$. It's only that large when the body is about to slide.

## First, does it move at all?

**Example 1.** A 10 kg block lies on a 30° slope with $\mu_s = 0.40$ and $\mu_k = 0.30$. A rope runs up the slope and over a pulley to a hanging mass of 6.0 kg. What happens?

Don't write an acceleration yet. First find out which way it wants to go.

- Down the slope, the block is pulled by $10 \times 9.8\sin 30° = 49$ N.
- On the other side, the hanging mass pulls with $6.0 \times 9.8 = 58.8$ N.

Without friction, the block would go up, and the difference is 9.8 N. Friction can hold up to $0.40 \times 10 \times 9.8\cos 30° = 33.9$ N. That's more than enough. So **nothing moves**, and the friction is exactly 9.8 N, pointing down the slope.

Somebody who begins with $\mu_kF_N$ gets a negative acceleration here, and believes in a block that slides backward by itself.

![A block on a thirty degree slope is tied by a rope over a pulley at the top to a hanging mass. The forces on each body are drawn: weight, normal force, tension and friction.](/figures/slope-pulley.svg)

**Example 2.** And if the hanging mass is 12 kg? Then it pulls with 117.6 N against $49 + 33.9 = 82.9$ N, and it starts. Now friction is kinetic, $0.30 \times 84.9 = 25.5$ N. For both bodies together:

$$
a = \frac{117.6 - 49 - 25.5}{10 + 12} = 1.96 \text{ m/s}^2
$$

and the tension follows from the hanging mass: $T = 12(9.8 - 1.96) = 94$ N. Check with the other one: $94 - 49 - 25.5 = 19.5$ N, and $10 \times 1.96 = 19.6$ N.

## One block on top of another

**Example 3.** A 2.0 kg box lies on a 6.0 kg sled, with $\mu_s = 0.30$ between them, and the sled is on ice. With what force can you pull the sled at most, so that the box doesn't slip?

Cut out the box. What moves it forward? It isn't your hand. It's the friction from the sled, and that's at most $0.30 \times 2.0 \times 9.8 = 5.88$ N. So the box can't get more than $a = \mu_sg = 2.94$ m/s². If both move together, $F = (2.0 + 6.0) \times 2.94 = 23.5$ N.

Here, friction points **in the direction of motion**. It works against slipping, not against moving.

## A curve with everything

**Example 4.** A curve with a radius of 80 m is banked at 12°, and $\mu_s = 0.50$. How fast can a car go?

The acceleration is **horizontal**, toward the center, so one axis has to be horizontal as well, and not along the road. At the highest speed, friction points down the bank.
- Vertical: $F_N\cos 12° - \mu F_N\sin 12° = mg$
- Horizontal: $F_N\sin 12° + \mu F_N\cos 12° = \frac{mv^2}{r}$

Divide the second by the first. Both $m$ and $F_N$ drop out:

$$
v^2 = rg\,\frac{\sin\theta + \mu\cos\theta}{\cos\theta - \mu\sin\theta} = 80 \times 9.8 \times \frac{0.208 + 0.489}{0.978 - 0.104} = 625 \quad\Rightarrow\quad v = 25 \text{ m/s}
$$

Check two special cases. With $\theta = 0$ it becomes $v^2 = \mu rg$, the flat curve. With $\mu = 0$ it's $v^2 = rg\tan\theta$, the curve on ice. Both are right.

![A car seen from behind on a banked curve. The normal force, the friction down the slope and the weight are drawn, together with a horizontal arrow for the acceleration toward the center.](/figures/banked-friction.svg)

## Your turn

**What do you ask about each arrow you draw in a force diagram?** Which other body exerts it. If there isn't one, the arrow has to go.

**When is static friction equal to $\mu_sF_N$?** Only when the body is just about to slide. Otherwise it's as large as equilibrium needs.

**Why do you choose a horizontal axis for a car on a banked curve?** Because the acceleration is horizontal, toward the center. Across it, the sum of the forces is then zero.

**Two blocks are joined by a light rope over a light pulley. What's the same for both?** The tension and the magnitude of the acceleration.

**How do you check an answer when you have only letters?** Look at the units and at special cases with a known result, such as an angle of zero or no friction.

## What to take away

Draw each body on its own with its forces, put one axis along the acceleration, write Newton's second law for every axis and every body, and link them through the ropes. Before you calculate an acceleration, check if the body moves at all. At the end, test the formula with a case whose answer you know.
