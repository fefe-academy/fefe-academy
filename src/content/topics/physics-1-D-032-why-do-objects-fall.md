---
title: "Why Do Objects Fall?"
level: 1
subject: physics
unit: "D"
order: 32
status: "available"
updated: "2026-12-18"
video: null
duration: null
cover: "The heaviest thing and the lightest thing fall at the same speed, and it took the world two thousand years to be sure."
---
Why do objects fall? Gravity pulls them, and in a vacuum all objects accelerate equally; in ordinary experience, a dropped hammer lands before a feather every time, one of the most reliable facts.

In a vacuum, with no air to blame, they land together. Every time.
Which is stranger, and much harder to believe.

## What wrong answer held for two thousand years?

Aristotle got this wrong, and so did everybody after him for a very
long time. The Aristotelian answer was that heavier things fall faster
because heavier things *want* to fall — the Earth is the natural place for
everything, and heavy things have more of a claim on it.

It is completely intuitive. It is also wrong.

## What evidence broke the wrong answer?

The mid-sixteenth century is when the experiments start. Domingo
de Soto wrote in 1551 that bodies in free fall accelerate uniformly. 
Giambattista Benedetti published papers arguing that objects made of the
same material fall at the same rate regardless of mass.

Then there is the Delft tower.

In 1586 the Flemish physicist Simon Stevin dropped two cannonballs of
different sizes and weights from the tower in Delft. They hit the
ground at the same time. The same time.

It was a beautiful experiment, because the cannonballs were heavy
enough that the effect of air resistance could not be mistaken for the
effect of mass. Stevin was removing the confound three hundred years
before anybody had the word for it.

## How did Galileo finish the job?

Galileo took the argument further, and his method was the modern one.
He did not drop objects — he rolled them down a gentle slope.

A slope slows the fall down enough to watch, and — this is the clever
part — it slows *everything* down by the same factor. A steeper slope
speeds everything up equally. The slope runs the experiment in slow
motion without changing what it shows.

What it showed was that balls rolling down the slope covered their
distances in proportion to the square of the time, regardless of their
mass.

Galileo had something else too: a telescope, and a ramp, and a water
bowl, and a way of timing the fall of a ball by listening for the moment
it hit the water. His careful measurements of balls rolling down
inclines established firmly that gravitational acceleration is the same
for every object.

## What is the real reason?

Now the physics, and it comes straight from Newton's second law.

The Earth's pull on a falling body of mass $m$ is:

$$
F = \frac{GMm}{r^2}
$$

Newton's second law says that force equals mass times acceleration:

$$
F = ma
$$

Set them equal, and the mass $m$ appears on both sides. Cancel
it, and what is left depends only on $G$, $M$ and $r$ — nothing about
the falling object at all.

$$
g = \frac{GM}{r^2} \approx 9.8\ \text{m/s}^2
$$

**The mass cancels.** That is the whole reason.

It means something remarkable: a feather and a football, in a vacuum,
accelerate at exactly the same rate and land at exactly the same time.

The number for the Earth is worth writing down:

$$
g = 9.81\ \text{m/s}^2
$$

That is the acceleration of a falling object every second, whatever
its mass. Once it is known, the rest is bookkeeping. For constant
acceleration, the distance covered in time $t$ is:

$$
s = ut + \tfrac{1}{2}at^2
$$

The speed it has reached is $v = u + at$. If you are given a
distance and asked for a speed, there is a third form that gets there
without the time:

$$
v^2 = u^2 + 2as
$$

### How do you calculate fall time and landing speed?

A ball is dropped from rest from a height of 45 m. How long does
it take to reach the ground, and how fast is it going when it lands?

*Step one, find the question:* the fall time, in seconds, and the landing
speed, in meters per second.

*Step two, the givens:* $u = 0$, $a = 9.81$ m/s², and $s = 45$ m.

*Step three, the formula:* $s = ut + \tfrac{1}{2}at^2$ and $v = u + at$.

*Step four, substitute:* $45 = \tfrac{1}{2}(9.81)t^2$, so $t^2 = 45/4.905 = 9.17$ and $t = 3.03$ s. Then $v = 0 + 9.81 \times 3.03 = 29.7$ m/s.

*Step five, the check:* $v^2 = 883$, and $u^2 + 2as = 0 + 2 \times 9.81 \times 45 = 883$. A fall of 45 m takes a bit over three seconds, which sounds right.

## Why does a feather fall slowly in air?

In air, the feather does fall slowly. The reason is not that it
is less affected by gravity.

In air, the feather has two forces on it: gravity pulling down, and
air resistance pushing up. The feather is large and light, so the
resistance is a large fraction of its weight. It reaches its terminal
velocity quickly, and a low one.

The ball is heavy and compact, so the resistance is a tiny fraction of
its weight. It keeps accelerating almost as if it were in a vacuum.

**The difference is entirely the air.** Remove the air and the
difference vanishes.

## What would happen if there were no atmosphere?

On the Moon there is no air to speak of, and that changes the story.
Without air there is no drag, and without drag there is no terminal
velocity: a falling object keeps speeding up all the way.

That is why the astronauts who landed there took their fall seriously,
and why a spacecraft from a high orbit has to slow itself down on purpose,
with engines or with a heat shield.

Anything dropped on a world with no atmosphere arrives moving faster
than with air, because air would have been braking it all the way down.

There is a video you can watch, because the argument deserves one. 
Apollo 15's commander David Scott dropped a hammer and a falcon feather
side by side on the lunar surface, and they hit the ground at the same
moment. The video is worth finding, because it settles an argument that people
had been having for two thousand years.

## Your turn

**What was Aristotle's answer, and why was it wrong?** That a heavier body falls faster because it has more weight pulling it down. It was wrong because the weight and the mass grow together, so the heavier object also has more mass to accelerate, and the two cancel.

**What broke the idea that a heavier object falls faster, and when?** Experiments, starting in the mid-sixteenth century. They broke it by timing the fall of bodies of different weights carefully enough to see the difference that was supposed to be there.

**What was Galileo's method, and why was it the modern one?** Careful measurement and a controlled comparison. That is still how it is done: you change one thing, you keep everything else the same, and you measure.

**What is the real reason objects fall at the same rate?** It comes straight from Newton's second law. The acceleration is F over m, and the force is the weight, which is m g, so the mass cancels and what is left is g for every object.

**Why does the feather still fall slowly in a room on Earth?** Because the air has to be pushed aside, and for a feather the drag is comparable with its tiny weight. On the Moon there is no air to speak of, and so the feather falls as fast as the ball.

## What to take away

Heavy things do not fall faster. The mass cancels out of the equation, and
everything falls at the same rate — about $9.8$ m/s². Aristotle was wrong
for two thousand years, and Stevin's cannonballs and Galileo's inclined
plane were what showed it.

The numbers for a fall come out of $s = ut + \tfrac{1}{2}at^2$ and
$v^2 = u^2 + 2as$, with $g = 9.81$ m/s².
