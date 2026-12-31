---
title: "How to Solve a Physics Problem: A System You Can Repeat"
level: 1
subject: physics
unit: "A"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
exerciseSheet: "/exercises/episode-008-how-to-solve-a-physics-problem-a-system-you-can-repeat.pdf"
cover: "A five-step method for every calculation in this course, how to rearrange a formula, and how to catch a wrong answer."
---
How do you solve a physics problem? Use a repeatable system. Example: a car travels 120 kilometers in 2 hours; find its average speed. Go on, try it.

The hard part is not the arithmetic. The hard part is knowing what to
write down, and in what order.

That is why good physicists do not solve problems by inspiration.
They use a system. Five steps. The same five steps, every single time.

## What are the five steps?

**Step one: what is the question?** Not what is given, what is *asked*.
Write it down. *Find the average speed.* That is what you are hunting.

**Step two: what is given?** List it, with the units. Distance, 120
kilometers. Time, 2 hours. Here is where you look for trouble: if the
distance is in kilometers, the time is in hours, and the answer has to be
in meters per second, then you have conversions to do.

**Step three: the formula.** Speed is distance divided by time, so
$v = d/t$. Picking the wrong one is the single most common mistake of
all.

**Step four: substitute, carefully.** $v = 120 \ \text{km} / 2 \ \text{h}$.
Write the units in as you go, not at the end.

**Step five: check.** Right unit? Right size? Does it make sense? 60
kilometers per hour is a perfectly normal road speed, so yes. That last
step is the one people skip, and it is the one that saves you.

## How do you work through an example?

Let's do it properly, with the units that actually matter. A car travels
120 kilometers in 2 hours. Find its average speed in meters per second.

*Step one.* Find the average speed, in meters per second. Written down, so
we cannot forget it.

*Step two.* The givens: distance, 120 kilometers; time, 2 hours; target
unit, meters per second. Two conversions are coming.

*Step three.* The formula: $v = d/t$.

*Step four.* Convert, then substitute. 120 kilometers is 120,000 meters. 2
hours is 7,200 seconds.

$$
v = \frac{120{,}000 \ \text{m}}{7{,}200 \ \text{s}} = 16.7 \ \text{m/s}
$$

*Step five.* Check. Meters per second is what we asked for. 16.7
meters per second is about 60 kilometers per hour, which is a sensible
road speed.

Notice something. We converted before we calculated. Step two is where
you spot the conversions, and you do them before you divide anything. If
you wait until the end to convert, you will be calculating with numbers that
are in the wrong units.

## How do you rearrange a formula?

Sometimes the formula is not in the shape you need, and step three means
rearranging it.

Here is one. You know the speed is 20 meters per second, and the time is
5 seconds. You want the distance. The speed formula is $v = d/t$, and
the distance is not on its own, so you cannot just use it as it is.

Multiply both sides by $t$:

$$
v \times t = d
$$

which gives you $d = v \times t$. That is the whole trick: whatever you
want to find, move it to one side on its own, and move everything else to
the other side. Then it is just the formula again.

Check it. 20 meters per second times 5 seconds is 100 meters. Now
look at the units: meters per second times seconds, the seconds cancel,
and you are left with meters. That is exactly what a distance should be.

## How do you catch a wrong answer?

A ball is traveling at 30 meters per second. How far does it go in 4
seconds? Somebody uses the speed formula backwards. They divide: 30
divided by 4. That is 7.5. They write 7.5 meters.

7.5 what? Meters per second, divided by seconds, gives meters per second
squared. Meters per second squared is not a distance. It is the unit of
acceleration. This answer is not a distance at all. **The unit check
caught it.**

There is a second check too: the size. Seven and a half meters in four
seconds is only a brisk walking pace. Something traveling at 30 meters
per second should cover a long way. The number itself was telling you
something was wrong.

## What are the three failure modes?

**Using the wrong formula.** Pick the formula that looks right instead
of the one that answers the question, and everything after it goes the
wrong way.

**Forgetting to convert.** If you divide 120 by 2, get 60, and only then
ask what the units were, you have no idea whether the answer is in
kilometers per hour or in meters per second. Convert first.

**A unit mismatch.** If the units do not come out as the units you were
asked for, something has gone wrong. The units are not decoration. They
are the quickest check you have.

## What is a formula with two speeds in it?

The speed formula has a sibling, and it is the one to reach for when the
speed itself is changing.

$$
a = \frac{v - v_0}{t}
$$

The numerator is the change in speed from $v_0$ to $v$, and the denominator
is the time $t$ it took. The units come out as meters per second divided
by seconds, which is the unit of acceleration that caught the wrong answer
earlier.

## How do the five steps work on another question?

A car is traveling at 10 meters per second, and 8 seconds later it is
traveling at 30 meters per second.

*Step one, find the question:* the acceleration, in meters per second squared.

*Step two, the givens:* the starting speed is 10 m/s, the final speed is
30 m/s, and the time is 8 s.

*Step three, the equation:* $a = (v - v_0)/t$.

*Step four, the arithmetic:* $a = (30 - 10)/8 = 20/8 = 2.5$ m/s².

*Step five, the check:* 100 km/h is 27.8 m/s, and a car that keeps
accelerating at 2.5 m/s² reaches it from rest in 11.1 s, which is a normal
figure for a family car. The units came out in meters per second squared,
which is what the question asked for.

## What can the method not do for you?

The five steps will not rescue a wrong model, because every formula
carries its assumptions with it. This one assumes the acceleration stays
the same for the whole time, and a real car never quite manages that.

## Your turn

**What is the first step of the five?** Work out what is being asked, and not what is being given. Those are different, because a problem usually hands you more than you need, and the extra numbers are there to be discarded on purpose.

**Why do you have to convert the units before you substitute?** Because
a formula only works when every quantity is in the unit it was written
for. If you divide 120 by 2, get 60, and only then ask what the units
were, you have no idea whether that 60 is kilometers per hour or meters
per second.

**What is the most common reason a physics answer comes out wrong?** Using the wrong formula. The usual reason for that is not carelessness but picking the formula that looks right rather than the one that answers the question you actually asked.

**How do you catch an answer that is wrong even though the arithmetic was right?** Check it against what you already know: the size, the direction and the units. An answer that is a factor of a thousand out, or that comes out in seconds when the question asked for minutes, is telling you something even if every step of the working was correct.

**Why is rearranging a formula part of the method rather than an extra?** Because the formula you are given is very often not in the shape you need. Step three of the five is putting it in shape. Algebra is how you do that, and if you cannot do it you cannot do the problem.

## What to take away

Five steps: find the question, list the givens, choose the formula,
substitute carefully, and check. Two checks: the unit and the size.
Always convert before you calculate, never after.
