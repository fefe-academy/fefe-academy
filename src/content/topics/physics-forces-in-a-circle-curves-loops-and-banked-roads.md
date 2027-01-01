---
title: "Forces in a Circle: Curves, Loops and Banked Roads"
level: 4
subject: physics
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "No extra force pushes you outward. Find which real forces point to the center, and solve curves, loops, conical pendulums and tilted roads."
---
Hold a bucket of water by the handle and swing it in a vertical circle over your head. If you do it fast enough, not a drop falls. What holds the water when the bucket is upside down? People usually answer "centrifugal force". But nothing pushes the water upward. In fact, at the highest point all the forces point **down**, and yet it doesn't fall out. Let's see why.

## What is the only equation you need?

In a circle there is an acceleration toward the center, so the real forces must have a sum toward the center:

$$
\sum F_{\text{toward the center}} = m\frac{v^2}{R} = m\omega^2 R
$$

The **centripetal force** isn't a new force. It is the name of that sum. Sometimes it is a tension, other times friction, gravity, a normal force or a mixture. In the diagram draw only the real ones.

When you feel that a curve throws you against the door, nothing pushes you outward. Your body tends to go straight on, and the door turns and gets in the way.

**The axis:** always one toward the **center** of the circle, not along the slope or the string.

## How do you take a flat curve?

**Problem 1.** A car takes a flat curve with a radius of 60 m. $\mu_s = 0.75$. What is its greatest speed? The only force toward the center is static friction, which points inward: $\mu_s mg = \frac{mv^2}{R}$, so

$$
v_{\max} = \sqrt{\mu_s g R} = \sqrt{0.75 \times 9.8 \times 60} = 21 \text{ m/s} = 76 \text{ km/h}
$$

The mass cancels, so the same sign works for a motorcycle and a truck. With rain and $\mu_s = 0.4$, the limit falls to 55 km/h.

## Why are roads tilted?

If the road leans inward at an angle $\theta$, the normal force also has a part toward the center. Without friction:

- Vertical: $F_N\cos\theta = mg$.
- Toward the center (horizontal!): $F_N\sin\theta = \frac{mv^2}{R}$.

$$
\tan\theta = \frac{v^2}{gR}
$$

![A car seen from behind on a road that leans inward. The normal force is split into a vertical part that holds the weight and a horizontal part toward the center.](/figures/banked.svg)

**Problem 2.** At what angle must a curve of 200 m be tilted for 90 km/h? $\tan\theta = \frac{625}{1{,}960} = 0.319$: $\theta = 17.7°$. Even on ice you could take it at exactly that speed. If you go slower you slide down, and if you go faster, up.

Be careful. Here you don't split the weight, as you would on a slope. The acceleration is horizontal, so the axes are horizontal and vertical.

A cyclist who leans into a curve, a plane that turns and a **conical pendulum**, a ball that turns on a string drawing a horizontal circle, follow the same formula.

**Problem 3. The conical pendulum.** A ball turns on a string of 80 cm that makes 25° with the vertical. The radius is $R = 0.8\sin 25° = 0.338$ m. $v = \sqrt{gR\tan 25°} = 1.24$ m/s. Each turn takes $\frac{2\pi R}{v} = 1.71$ s.

## What happens in a vertical circle?

The speed changes, but at the highest and the lowest points the forces are vertical, and you can use the same equation.

**At the bottom**, the center is above: $T - mg = \frac{mv^2}{R}$, so $T = mg + \frac{mv^2}{R}$. It is the point of greatest tension.

**At the top**, the center is below. Weight and tension both point to it: $T + mg = \frac{mv^2}{R}$.

If the speed drops, $T$ decreases until it becomes zero. That is the limit, with only the weight to turn the object:

$$
mg = \frac{mv^2}{R} \quad \Rightarrow \quad v_{\min} = \sqrt{gR}
$$

That is the secret of the bucket. The water does fall, but at that speed the bucket falls just as fast along its circle.

**Problem 4. The bucket.** With an arm of 1 m, $v_{\min} = \sqrt{9.8} = 3.1$ m/s, about one turn every two seconds.

**Problem 5. From bottom to top.** A ball on a string of length $R$ needs $\sqrt{gR}$ at the top. What speed must it have at the bottom? With energy: $\frac{1}{2}v_b^2 = \frac{1}{2}gR + g \cdot 2R$, so $v_b = \sqrt{5gR}$. The tension at the bottom is $mg + 5mg = 6mg$. For a ball of 200 g, 11.8 N.

### What if the car goes over a hill?

**Problem 6.** On top of a hill with a radius of 40 m, the center is below and the normal force points up: $mg - F_N = \frac{mv^2}{R}$. You feel lighter. When $F_N = 0$, at $v = \sqrt{gR} = 19.8$ m/s, the car takes off. The formula is the same as in the loop, but here it is a **maximum** speed.

## Your turn

**What is the centripetal force?** The sum of the real forces toward the center of the circle. It isn't an additional force, and it doesn't appear in the diagram.

**What force makes a car turn on a flat road?** The static friction of the road on the tires, directed toward the center of the curve.

**Why doesn't the water fall from a bucket at the top of its circle?** Its weight is used to bend its path. At a sufficient speed, the bucket curves down at least as fast as the water falls.

**Where on a vertical circle is a string most likely to break?** At the lowest point, where it has to hold the weight and also provide the centripetal force, and where the speed is greatest.

**In a banked curve, why don't you put the axes along the slope?** The acceleration points to the center of the curve, which is horizontal. One axis must follow it.

## What to take away

Draw only the real forces, put one axis toward the center and set the sum equal to $mv^2/R$. On a flat curve friction does the work, and on a banked one the normal force helps, with $\tan\theta = v^2/(gR)$. In a vertical circle, at the top the least speed is $\sqrt{gR}$, and at the bottom the tension is greatest. Combine it with energy when the speed changes between two points.
