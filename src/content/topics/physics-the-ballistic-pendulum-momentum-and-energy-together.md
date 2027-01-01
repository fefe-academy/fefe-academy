---
title: "The Ballistic Pendulum: Momentum and Energy Together"
level: 4
subject: physics
unit: "E"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How do you measure the speed of a bullet with a string, a block of wood and a ruler? In two steps, each with its own law, and the order matters."
---
In 1742, an English engineer named Benjamin Robins wanted to know how fast a musket ball flies. There were no cameras and no clocks that could measure a thousandth of a second. So he hung a heavy block of wood from a frame, fired into it and measured with a ribbon how far it swung back. Then he sat down and calculated 500 meters per second, faster than sound. The artillery officers didn't believe him. His method is still in use, and the thinking behind it has become one of the favorite problems in mechanics.

## Two events, two laws

A bullet with the mass $m$ hits a block with the mass $M$ that hangs at rest. It gets stuck, and the block swings up by a height $h$. It's tempting to say: the energy of the bullet turns into height. That gives a wrong result, and not by a little.

Cut the story in two.

**First, the impact.** It takes about a thousandth of a second. In that time, the block hardly moves, so the strings still hang straight, and no horizontal force acts from outside. **Momentum is conserved.** Energy isn't, because the bullet drills a hole and everything gets warm.

$$
mv = (m + M)V
$$

**Then, the swing.** Nothing breaks now. The strings pull at right angles to the motion, so they do no work. **Energy is conserved.** Momentum isn't, since gravity and the strings slow the block down.

$$
\tfrac{1}{2}(m + M)V^2 = (m + M)gh
$$

Put the two together:

$$
v = \frac{m + M}{m}\,\sqrt{2gh}
$$

![Three pictures in a row: a bullet flies toward a hanging block, the block with the bullet inside starts to move with the speed V, and the block has swung up by the height h. Under the first step stands momentum, under the second energy.](/figures/ballistic-steps.svg)

**Example 1.** A bullet of 10 g hits a block of 2.49 kg, and the block rises by 20 cm. Right after the impact: $V = \sqrt{2 \times 9.8 \times 0.20} = 1.98$ m/s. Before it: $v = \frac{2.50}{0.010} \times 1.98 = 495$ m/s.

How much energy was lost in the impact? The bullet brought $\frac{1}{2} \times 0.010 \times 495^2 = 1{,}225$ J, and the block left with 4.9 J. So 99.6% turned into heat and splinters. Whoever used energy for the whole thing would get $v = 31$ m/s and think that bullets fly like tennis balls.

In fact the part that remains is always $\frac{m}{m + M}$, here one 250th. A small hammer hitting a big anvil leaves nearly all its energy in the metal between them, and that's just what a blacksmith wants.

## The height is hard to measure

Twenty centimeters up are easy to see, but real pendulums rise by a few millimeters. Measure the sideways distance $d$ instead. With strings of length $L$,

$$
h = L - \sqrt{L^2 - d^2} \approx \frac{d^2}{2L}
$$

**Example 2.** Strings of 3.0 m, and the block moves 24 cm to the side. $h = 3.0 - \sqrt{9.0 - 0.0576} = 9.6$ mm. That's how Robins did it with his ribbon.

## The same idea in other clothes

As soon as a problem has a short impact and then a longer motion, or the other way around, cut it in two and choose the right law for each part.

| Part of the story | Law |
|---|---|
| something falls, swings or rolls down | energy |
| something hits, sticks or explodes | momentum |
| something slides until it stops | energy with friction |
| something flies through the air | equations of a throw |

**Example 3.** A ball of clay of 0.50 kg hangs from a string 1.6 m long. It's let go from the horizontal and at the bottom hits a block of 1.5 kg that's standing on a table, and sticks to it. $\mu_k = 0.25$. How far do they slide?

1. Swing (energy): $v = \sqrt{2 \times 9.8 \times 1.6} = 5.6$ m/s.
2. Impact (momentum): $V = \frac{0.50 \times 5.6}{2.0} = 1.4$ m/s. The string goes slack, and they slide off together.
3. Slide (friction): $d = \frac{V^2}{2\mu g} = \frac{1.96}{4.9} = 0.40$ m.

![A ball of clay swings down from the horizontal, hits a block on a table and slides on with it. The three stages are numbered and labeled energy, momentum and friction.](/figures/clay-swing.svg)

**Example 4.** And if the ball is made of steel and bounces back elastically? Then the impact has two laws. For a body at rest that's hit elastically, $V = \frac{2m}{m + M}v = \frac{1.0}{2.0} \times 5.6 = 2.8$ m/s. The block slides four times as far, 1.6 m. A hit that bounces gives more momentum than one that sticks.

## Your turn

**Why can't you use the conservation of energy for the impact of the bullet?** Most of the energy turns into heat and deformation, because the bullet gets stuck.

**Why can't you use the conservation of momentum while the block swings up?** Gravity and the strings are external forces, and they have time to act. The block comes to rest, so its momentum is gone.

**What fraction of the energy is left after a body of mass $m$ gets stuck in one of mass $M$ at rest?** $\frac{m}{m + M}$.

**Which law do you use for a body that slides to a stop?** The energy balance with the work of friction, or Newton's second law with kinematics.

**The block is made twice as heavy, and the bullet is the same. What happens to the height?** The speed after the impact is about half, so the height is about a quarter.

## What to take away

In a collision where bodies stick together, momentum is conserved and energy isn't. In a swing without friction, energy is conserved and momentum isn't. Split the story into parts, use the right law for each, and hand over the speed from one part to the next. For the ballistic pendulum, this gives $v = \frac{m + M}{m}\sqrt{2gh}$.
