---
title: "Friction with Numbers"
level: 2
subject: physics
unit: "C"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Without friction you couldn't walk, and with too much of it you couldn't move a sofa. Learn to calculate the force that holds things back, and to find out whether something will slide."
---
You push a wardrobe with all your strength and nothing happens. You push a bit harder, and suddenly it moves, and now it's easier to keep it going. What changed in that instant? You didn't get stronger. The floor let go.

## Where does friction come from?

However smooth a surface looks, under a microscope it has hills and valleys. When two surfaces press together, they touch only at the tops of the hills, and there they catch and even stick. Sliding means breaking those small bonds all the time.

Two things decide how large the friction is: **what the surfaces are made of**, and **how hard they press together**. The pressing is done by the normal force, $F_N$.

## How do you calculate it?

$$
f_k = \mu_k\,F_N
$$

The Greek letter $\mu$, mu, is the **coefficient of friction**. It's a number without a unit that depends on the two materials. The $k$ stands for **kinetic**, which means "in motion".

On a flat floor, with nobody pulling up or down, the normal force equals the weight: $F_N = m\,g$.

**Example.** You drag a 25 kg box over a floor with $\mu_k = 0.30$.

1. Normal force: $F_N = 25 \times 9.8 = 245$ N.
2. Friction: $f_k = 0.30 \times 245 = 73.5$ N.

To keep the box moving at a steady velocity you have to pull with 73.5 N, much less than the 245 N that you'd need to lift it. That's why you drag heavy things.

## Why is the start the hardest part?

While nothing slides, the friction is called **static**, $f_s$. It's a clever force. It pushes back exactly as hard as you push, no more and no less, until it reaches its limit:

$$
f_s \leq \mu_s\,F_N
$$

![A graph of friction against the applied force. It climbs in a straight line to a peak, drops suddenly to a lower level and stays flat.](/figures/friction.svg)

| Surfaces | $\mu_s$ | $\mu_k$ |
| --- | --- | --- |
| rubber on dry concrete | 1.0 | 0.8 |
| wood on wood | 0.4 | 0.2 |
| steel on ice | 0.03 | 0.02 |

These values are approximate, because a little dust or water changes them. But nearly always $\mu_s$ is larger than $\mu_k$. So once the wardrobe starts to slide, it gets easier. Don't stop halfway.

## Will it move?

**Example.** A 40 kg chest stands on a floor with $\mu_s = 0.40$ and $\mu_k = 0.25$. You push it horizontally with 120 N. Then a friend helps and together you push with 180 N. What happens?

1. Normal force: $F_N = 40 \times 9.8 = 392$ N.
2. Limit of the static friction: $0.40 \times 392 = 157$ N.
3. With 120 N you're below the limit. The chest doesn't move, and the friction is **120 N**, not 157.
4. With 180 N you're above it. The chest slides, and now the friction is $0.25 \times 392 = 98$ N.
5. Acceleration: $a = \frac{180 - 98}{40} = 2.05$ m/s².

Always check the limit first. If you skip step 2, you may calculate the acceleration of something that never moved.

## Does the area matter?

Hardly, and it goes against what you'd expect. If you lay a brick on its large side, more hills touch, but each one is pressed less. The two effects cancel out. That's why there is no area in the equation.

Racing cars have wide tires for another reason. Soft rubber doesn't follow this simple law exactly, and a wide tire heats up and wears out more slowly.

## Is friction a friend or an enemy?

Both. In an engine it wastes fuel and wears out the parts, so we add oil. But when you walk, your foot pushes the floor backward and the static friction pushes **you** forward. On ice that push is missing, and you find out at once how much you needed it. Brakes, screws, knots and matches all work thanks to friction.

And if somebody pulls the box upward at an angle, they carry part of its weight. The normal force becomes smaller, and so does the friction. Pressing down on it does the opposite. So to drag something heavy, pull a little upward instead of pushing it from above.

## Your turn

**What does the coefficient of friction depend on?** On the two materials that touch and on the state of their surfaces.

**You push a closet with 50 N and it doesn't move. How large is the friction?** Exactly 50 N. Static friction matches your push.

**Why is it easier to keep a box sliding than to start it?** The kinetic coefficient is smaller than the static one.

**You put 10 kg of books on a sled. What happens to the friction?** It grows, because the normal force is larger.

**Which friction pushes you forward when you walk?** The static friction, because your shoe doesn't slide on the floor.

## What to take away

Kinetic friction is $f_k = \mu_k\,F_N$, and it acts against the sliding. Static friction matches your push up to a limit, $\mu_s\,F_N$. On a flat floor the normal force equals the weight. First check whether you pass the limit. Then, if the body slides, use the kinetic value in Newton's second law.
