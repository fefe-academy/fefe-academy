---
title: "Why Do Objects Fall?"
level: 1
subject: physics
unit: "D"
order: 33
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The heaviest thing and the lightest thing fall at the same rate, and it took the world two thousand years to be sure."
---
Why do objects fall? Gravity pulls them. In everyday life a dropped
hammer lands before a feather every time, and it is one of the most
reliable facts there is.

In a vacuum, with no air to blame, they land together. Every time.
Which is stranger, and much harder to believe.

## What wrong answer held for two thousand years?

Aristotle got this wrong, and so did everybody after him for a very
long time. The Aristotelian answer was that heavier things fall faster
because heavier things *want* to fall — the Earth is the natural place for
everything, and heavy things have more of a claim on it.

It is completely intuitive. It is also wrong.

## What evidence broke the wrong answer?

The mid-sixteenth century is when the experiments start. Domingo de Soto
wrote in 1551 that bodies in free fall accelerate uniformly. Soon
afterward Giambattista Benedetti argued in print that objects made of
the same material fall at the same rate regardless of mass.

Then there is the Delft tower.

In a book published in 1586, the Flemish engineer Simon Stevin described
dropping two lead balls, one ten times heavier than the other, about
thirty feet onto a wooden board. The two landings sounded like a single
knock.

It was a beautiful experiment, because both balls were heavy and compact
enough for air resistance to make almost no difference.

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

He timed each roll with water. A thin jet ran from a large vessel into a
cup for as long as the ball was moving, and he weighed the water
afterward. Those careful measurements established firmly that the
acceleration down a slope is the same for every ball.

## What is the real reason?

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

It means something remarkable: a feather and a bowling ball, in a vacuum,
accelerate at exactly the same rate and land at exactly the same time.

The number for the Earth is worth writing down:

$$
g = 9.81\ \text{m/s}^2
$$

A falling object gains 9.81 meters per second of speed every second,
whatever its mass. Once it is known, the rest is bookkeeping. For
constant acceleration, the distance covered in time $t$ is:

$$
s = v_0t + \tfrac{1}{2}at^2
$$

The speed it has reached is $v = v_0 + at$. If you are given a
distance and asked for a speed, there is a third form that gets there
without the time:

$$
v^2 = v_0^2 + 2as
$$

### How do you calculate fall time and landing speed?

A ball is dropped from rest from a height of 45 m. How long does
it take to reach the ground, and how fast is it going when it lands?

*Step one, find the question:* the fall time, in seconds, and the landing
speed, in meters per second.

*Step two, the givens:* $v_0 = 0$, $a = 9.81$ m/s², and $s = 45$ m.

*Step three, the formula:* $s = v_0t + \tfrac{1}{2}at^2$ and $v = v_0 + at$.

*Step four, substitute:* $45 = \tfrac{1}{2}(9.81)t^2$, so $t^2 = 45/4.905 = 9.17$ and $t = 3.03$ s. Then $v = 0 + 9.81 \times 3.03 = 29.7$ m/s.

*Step five, the check:* $v^2 = 883$, and $v_0^2 + 2as = 0 + 2 \times 9.81 \times 45 = 883$. A fall of 45 m takes a little over three seconds, which sounds right.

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

That is why the spacecraft that landed there had to fire their engines
on the way down. A parachute or a heat shield needs air to push against,
and the Moon has none.

Anything dropped on a world with no atmosphere arrives moving faster
than with air, because air would have been braking it all the way down.

There is a video you can watch, because the argument deserves one. 
Apollo 15's commander David Scott dropped a hammer and a falcon feather
side by side on the lunar surface, and they hit the ground at the same
moment. The video is worth finding, because it settles an argument that people
had been having for two thousand years.

## Your turn

**What was Aristotle's answer, and why was it wrong?** That a heavier
body falls faster, because it has a stronger tendency toward the Earth.
It was wrong because the weight and the mass grow together, so the
heavier object also has more mass to accelerate, and the two cancel.

**What broke the idea that a heavier object falls faster, and when?**
Experiments, starting in the mid-sixteenth century. People let bodies of
different weights fall side by side, and the big difference that was
supposed to be there never showed up.

**What was Galileo's method, and why was it the modern one?** Careful measurement and a controlled comparison. That is still how it is done: you change one thing, you keep everything else the same, and you measure.

**What is the real reason objects fall at the same rate?** It comes straight from Newton's second law. The acceleration is F over m, and the force is the weight, which is m g, so the mass cancels and what is left is g for every object.

**Why does the feather still fall slowly in a room on Earth?** Because the air has to be pushed aside, and for a feather the drag is comparable with its tiny weight. On the Moon there is no air to speak of, and so the feather falls as fast as the ball.

## What to take away

Heavy things do not fall faster. The mass cancels out of the equation,
and everything falls at the same rate — about $9.8$ m/s². Aristotle was
wrong for two thousand years, and Stevin's lead balls and Galileo's
inclined plane were what showed it.

The numbers for a fall come out of $s = v_0t + \tfrac{1}{2}at^2$ and
$v^2 = v_0^2 + 2as$, with $g = 9.81$ m/s².
