---
title: "Static and Kinetic Friction"
level: 4
subject: physics
unit: "B"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Friction is the only force that adapts itself. Learn to decide whether something moves before you calculate how, and to treat walls, stacks and tires."
---
Every other force has a formula. Give it the data and it returns a number. Static friction isn't like that. It is as large as it has to be, up to a limit, and in the direction that is needed. For that reason, problems about friction begin with a question and not with a formula: does it slide or not? If you answer wrong, all the rest is well calculated and false.

## What is the plan?

1. **Suppose** that it doesn't slide. Treat $f_s$ as an unknown.
2. Calculate the $f_s$ needed, and the normal force.
3. Compare with the limit $\mu_s F_N$.
   - If $f_s \leq \mu_s F_N$, the supposition was right. Finished.
   - If $f_s > \mu_s F_N$, it slides. Start again with $f_k = \mu_k F_N$.

The direction of $f_s$ is that which **prevents** the sliding. If you don't know it, choose one. A negative result means that it points the other way.

![A graph of friction against the applied force. It rises along a straight line at 45 degrees up to a maximum, drops a little, and stays constant while the object slides.](/figures/friction-graph.svg)

## How do you work with an inclined push?

**Problem 1. The box and the angle.** You push a box of 30 kg with a force $F$ directed 25° **below** the horizontal. $\mu_s = 0.45$. What force makes it move?

- Vertical: $F_N = mg + F\sin 25°$.
- Horizontal, at the limit: $F\cos 25° = \mu_s F_N$.

$$
F = \frac{\mu_s mg}{\cos 25° - \mu_s\sin 25°} = \frac{132.3}{0.906 - 0.190} = 185 \text{ N}
$$

Look at the denominator. If the angle grows, it gets smaller, and it becomes **zero** when $\tan\theta = \frac{1}{\mu_s}$, here at 65.8°. From that angle on, no force in the world can move the box. The harder you push, the more you nail it to the ground.

### And if you pull upward, what is the best angle?

$F = \dfrac{\mu mg}{\cos\theta + \mu\sin\theta}$. The force is smallest when the denominator is largest. Take the derivative: $-\sin\theta + \mu\cos\theta = 0$, so $\tan\theta = \mu$. With $\mu = 0.45$, the best angle is 24.2°.

## Can friction hold something against a wall?

**Problem 2.** You press a book of 1.2 kg against a wall with a horizontal force. $\mu_s = 0.35$. What is the least force that keeps it from falling?

Now the normal force is **horizontal** and equals your push: $F_N = F$. Friction is vertical and holds the weight: $f_s = mg = 11.8$ N. The condition: $11.8 \leq 0.35F$, so $F \geq 33.6$ N.

If you push with 100 N, friction doesn't grow. It is still 11.8 N, since the book needs no more.

## What happens with two blocks, one on top of the other?

**Problem 3.** A block A of 2 kg rests on a block B of 5 kg, which stands on a table without friction. Between A and B, $\mu_s = 0.4$ and $\mu_k = 0.3$. You pull B with a horizontal force. (a) What is the largest force for which they move together? (b) What happens with 50 N?

**(a)** The only horizontal force on A is friction, which drags it **forward**. At most, $a = \mu_s g = 3.92$ m/s². Together: $F = 7 \times 3.92 = 27.4$ N.

**(b)** 50 N is more, so A slides on B. A: $a_A = \mu_k g = 2.94$ m/s². B: $50 - 0.3 \times 19.6 = 5a_B$, so $a_B = 8.82$ m/s². B escapes from under A. It is the trick of the tablecloth: pull fast enough, and the plates hardly notice.

If you pull **A** instead, the limit is another. Now it is B that depends on friction: $a_{\max} = \frac{0.4 \times 19.6}{5} = 1.57$ m/s², and $F = 7 \times 1.57 = 11.0$ N.

## Why does a car accelerate with static friction?

When a tire rolls without slipping, the point that touches the road is at **rest** for an instant. So the friction is static, and it can reach $\mu_s F_N$. If the wheel spins or locks, the friction becomes kinetic, which is smaller, and you lose control of the direction as well.

**Problem 4.** In a car with front-wheel drive, 60% of the weight rests on the driving wheels. $\mu_s = 0.8$. What is its greatest acceleration? Only those wheels push: $a = 0.8 \times 0.6 \times 9.8 = 4.7$ m/s². With four driving wheels, 7.8 m/s². All cars brake with four wheels, and for that reason they brake better than they accelerate.

## Your turn

**How do you decide whether an object slides?** Calculate the static friction that equilibrium would require and compare it with $\mu_s F_N$. If it exceeds that limit, the object slides.

**You press a book against the wall harder than necessary. How much is the friction?** Exactly the weight of the book. It only needs to balance the weight, although it could give more.

**What force moves a box that rests on the floor of a truck that accelerates?** The static friction of the floor on the box, directed forward.

**Why can it be impossible to move a box by pushing it steeply downward?** The push increases the normal force, and with it the limit of friction, faster than its horizontal part grows.

**What kind of friction acts on a wheel that rolls without slipping?** Static friction, because the point of contact has zero velocity with respect to the ground.

## What to take away

Start by supposing that nothing slides, and find the friction that this would need. If it doesn't exceed $\mu_s F_N$, that is the answer. If it does, use $\mu_k F_N$ and find the acceleration. The normal force depends on every push with a perpendicular part, and on a wall it is horizontal. Friction can be the force that moves an object, as with a box on a truck or a car that starts.
