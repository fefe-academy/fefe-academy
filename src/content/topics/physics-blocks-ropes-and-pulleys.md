---
title: "Blocks, Ropes and Pulleys"
level: 4
subject: physics
unit: "B"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When a rope joins two blocks, they share one acceleration and one tension. Learn to write one equation per block and to add them so that the tension disappears."
---
In 1784 George Atwood hung two almost equal weights from the ends of a string over a pulley. One of them went down so slowly that you could time it with a pendulum clock. He had slowed down gravity without changing its laws. From this simple apparatus come elevators with counterweights, and a whole family of problems that all give way to the same method.

## What does the rope do?

We use an **ideal** rope and an **ideal** pulley: no mass, no friction, and the rope doesn't stretch. Then:

- The **tension** is the same along the whole rope, on both sides of the pulley.
- Both blocks have the same speed and the same size of **acceleration**.

The pulley only changes the direction. So choose a positive direction for the motion of the **whole** rope. If the block on the right goes down, that on the left goes up, and both are positive.

## What is the method?

1. Guess in which direction it moves.
2. Draw a diagram for each block, with its weight and its tension.
3. Write $\sum F = ma$ for each, along its own direction of motion.
4. **Add** the equations. The tension cancels, and you get $a$.
5. Put $a$ into one of them to find $T$.

**Problem 1. Atwood's machine.** $m_1 = 3$ kg and $m_2 = 5$ kg hang from both ends.

$m_2$ goes down: $m_2 g - T = m_2 a$. $m_1$ goes up: $T - m_1 g = m_1 a$. Add them:

$$
a = \frac{m_2 - m_1}{m_1 + m_2}\,g = \frac{2}{8} \times 9.8 = 2.45 \text{ m/s}^2
$$

$T = 3(9.8 + 2.45) = 36.75$ N. It lies between the two weights, 29.4 N and 49 N. It has to. The light one is pulled up with more than its weight, and the heavy one is held with less than its own. If your $T$ isn't between them, look for the mistake.

![On the left, two blocks hang from a rope over a pulley. On the right, one block rests on a table and is joined over a pulley at the edge to another that hangs.](/figures/atwood.svg)

### Is there a shortcut?

Look at both as one body of 8 kg moved by the difference of the weights, $19.6$ N. Then $a = \frac{19.6}{8}$. It gives the acceleration at once. But to find the tension you need to isolate one block.

**Problem 2. Table and hanging block.** A block of 4 kg on a table, with $\mu_k = 0.3$, is joined to another of 2.5 kg that hangs. Find $a$ and $T$.

First: does it move? With $\mu_s = 0.4$, friction can reach $0.4 \times 39.2 = 15.7$ N, and the hanging weight is 24.5 N. It moves.

- Hanging: $24.5 - T = 2.5a$.
- Table: $T - 0.3 \times 39.2 = 4a$.

Add: $24.5 - 11.76 = 6.5a$, so $a = 1.96$ m/s² and $T = 24.5 - 4.9 = 19.6$ N.

The tension is **not** 24.5 N. It would be so only if the hanging block didn't accelerate.

**Problem 3. Two slopes, or a slope and a hanging block.** $m_1 = 6$ kg on a slope of 30° with $\mu_k = 0.2$ and $\mu_s = 0.25$. $m_2 = 5$ kg hangs.

Which way? $m_2 g = 49$ N pulls $m_1$ up. The weight along the slope is $6 \times 9.8 \times 0.5 = 29.4$ N. The difference, 19.6 N, exceeds the static friction, $0.25 \times 50.9 = 12.7$ N. So $m_1$ goes up, and friction points downhill.

$$
49 - 29.4 - 0.2 \times 50.9 = 11a \quad \Rightarrow \quad a = 0.856 \text{ m/s}^2
$$

$T = 5(9.8 - 0.856) = 44.7$ N.

Without friction, a wrong guess about the direction only gives a negative $a$. **With** friction it gives a false number, because friction would point the wrong way. Compare the forces first.

## What if there are three blocks?

**Problem 4.** On a table without friction, three blocks of 2, 3 and 5 kg are joined in a row by ropes. You pull the last one with 40 N. Find the tension of each rope.

$a = \frac{40}{10} = 4$ m/s². The rope between 2 and 3 only drags the 2 kg: $T_1 = 8$ N. The rope between 3 and 5 drags 5 kg: $T_2 = 20$ N. The closer to the pull, the greater the tension. In a train, the first coupling bears the most.

## What about a movable pulley?

If a block hangs from a movable pulley, two stretches of rope hold it. The free end of the rope moves **twice** as far, and so its speed and its acceleration are twice as large.

**Problem 5.** A block $m_1 = 2$ kg hangs from the free end of a rope. The rope passes over a fixed pulley and around a movable one, from which $m_2 = 6$ kg hangs. If $m_2$ goes down with $a$, $m_1$ goes up with $2a$.

- $m_2$: $58.8 - 2T = 6a$
- $m_1$: $T - 19.6 = 2 \times 2a = 4a$

Multiply the second by 2 and add: $58.8 - 39.2 = 14a$, so $a = 1.4$ m/s². $m_1$ goes up at 2.8 m/s², and $T = 25.2$ N.

## Your turn

**What do two blocks joined by an ideal rope share?** The size of the acceleration and the tension of the rope.

**Why does the tension disappear when you add the equations of the two blocks?** It pulls one forward and the other backward with the same size, so it is an internal force of the whole.

**A block hangs from a rope and goes down speeding up. Is the tension larger or smaller than its weight?** Smaller. The net force must point downward, so the weight has to win.

**Why is it risky to guess the direction of the motion when there is friction?** Friction would be drawn in the wrong direction, and the result would be false, not just negative.

**In a row of blocks that are pulled, which rope bears the most tension?** The one closest to the pull, because it has to accelerate all the blocks behind it.

## What to take away

Draw one diagram per block and take the direction of the motion as positive in each. Write one equation for each and add them, so that the tension cancels and gives the common acceleration. Then use a single block to find the tension. With friction, compare the forces first to know which way it moves. With a movable pulley, one block travels twice as far as the other, and its acceleration is twice as large.
