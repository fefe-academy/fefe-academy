---
title: "The Center of Mass and Conservation in Many-Body Systems"
level: 4
subject: physics
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Replace a sprawling tangle of bodies with one point, and a problem that looked impossible becomes a single line of arithmetic."
---
Momentum conservation is easy to apply to two objects. It is much
harder to apply to the twelve people in a rowboat, or the twenty
people on a trolley, or the entire contents of a car that has hit a
tree.

And the solution to that difficulty is a single idea: replace the whole
mess with one point.

## The center of mass

**The center of mass of a system of particles is the unique point at
which the weighted relative positions of the distributed mass sum to
zero.**

And for a collection of point masses, it is simply the mass-weighted
average of their positions:


$$
\vec{R} = \frac{\sum_i m_i \vec{r}_i}{\sum_i m_i}
$$


And for a body of uniform density it is at the centroid, which is the
geometric center. And for an object of uniform density, the center of
mass is fixed in relation to the body.

**And here is the useful property: the center of mass of a system moves
as though the entire mass of the system were concentrated at that
point, acted on by the total external force.**

**In Newton's words, the center of mass moves as though all the parts
of the system were struck by a resultant force equal to the sum of the
external forces on the system, applied at the center of mass.**

And that single sentence is why the center of mass is the right place
to do the bookkeeping.

## A worked example: two people and a plank

And now a real problem. A 2.0 kg person stands at the front of a 6.0 kg
plank of length 4.0 m, which is floating in still water. And then the
person walks to the back.

**Step one, find the center of mass before the walk.** Take the origin
at the front of the plank, and the plank's center is at 2.0 m, so the
center of mass is:


$$
\vec{R} = \frac{2.0 \times 0 + 6.0 \times 2.0}{2.0 + 6.0} = \frac{12.0}{8.0} = 1.5 \text{ m}
$$


**Step two, find it after the walk.** The person is now at 4.0 m:


$$
\vec{R} = \frac{2.0 \times 4.0 + 6.0 \times 2.0}{2.0 + 6.0} = \frac{8.0 + 12.0}{8.0} = 2.5 \text{ m}
$$


**Step three, use the fact that the center of mass does not move.** The
plank is floating in still water, so the only horizontal forces are
internal to the person-plank system, and the center of mass must stay
at 1.5 m.

Let the plank shift backward by $d$. The person, who was at 4.0 m
relative to the plank's front, is now at $4.0 - d$ in the original
frame, and the plank's center is at $2.0 - d$. So:


$$
\frac{2.0(4.0 - d) + 6.0(2.0 - d)}{8.0} = 1.5
$$



$$
\frac{8.0 - 2.0d + 12.0 - 6.0d}{8.0} = 1.5
$$



$$
20.0 - 8.0d = 12.0
$$



$$
d = 1.0 \text{ m}
$$


**And the plank has moved 1.0 m backward.** And you can see the
result without any algebra at all: the 2 kg person moved 4 m forward,
the 6 kg plank moved 1 m backward, and the products $2 \times 4$ and
$6 \times 1$ are both 8, so the center of mass has not moved.

## When the system is not floating

And the plank case is the easy one, because the center of mass simply
does not move. **And when there is a net external force, the center of
mass accelerates, and that acceleration is given by Newton's second law
applied to the whole system:**


$$
\vec{a}_{cm} = \frac{\vec{F}_{external}}{M_{total}}
$$


And that gives a wonderfully useful shortcut for explosions and
collisions.

**And here is the classic example.** A shell of mass 10 kg flies apart
in flight into two pieces of 5 kg each. One piece continues forward at
200 m/s and the other goes backward at 200 m/s. And before the
explosion the shell was doing 800 m/s. And the question is: what
happens?

And the answer, from momentum, is nothing at all. The total momentum
before was $10 \times 800 = 8000$ kg·m/s. After, it is $5 \times 200
+ 5 \times (-200) = 1000 - 1000 = 0$. And the momentum does not
match, so the shell must have been doing 800 m/s... no, it must have
been doing zero. And that is the point: **an explosion cannot change
the motion of the center of mass.** The center of mass continues along
exactly the same path it was on before, whatever the pieces do.

**And a second classic example.** A 60 kg man stands on a 5 kg skateboard
on frictionless ice and throws a 1 kg ball forward at 20 m/s. And the
question is: what happens to the skateboard?

And the answer uses momentum. The total momentum before is zero, so
after it must be zero. And if the ball goes forward at 20 m/s, then
the man must go backward, and:


$$
1 \times 20 + 65 \times v_{skateboard+man} = 0
$$



$$
v_{skateboard+man} = -0.31 \text{ m/s}
$$


**And the man and the board recoil at 0.31 m/s, backward, and they roll
away slowly while the ball flies off quickly.** And that is the same
conservation law that makes a rocket work, and a recoil rifle, and the
splash when you dive into a pool.

## The center of mass in space

And the most striking use of the idea is in space, where there is no
gravity to push things around and no friction to slow them down.

**In the absence of external forces, the center of mass of a system
moves at constant velocity, in a straight line.** And every part of
the system may be doing something quite different, and none of it
changes the center of mass.

And so if an astronaut on the International Space Station throws a
suitcase away, the station and the astronaut move in the opposite
direction, so that the center of mass of the station-astronaut-case
system carries on along the same path at the same speed.

**And this is why the space station does not simply fly away when an
astronaut walks across it.** The station is in free fall, and the
center of mass of the whole station-plus-astronaut system is falling
at exactly the rate that the station would fall on its own. And the
station does not fall on its own, because it is moving sideways fast
enough to keep missing the Earth. And the astronaut walking to the
other end of the station just makes the station rotate very slightly
around the combined center of mass.

## Your turn

**Three masses of 1 kg, 2 kg and 3 kg sit at 0 m, 1 m and 2 m. Where
is the center of mass?** $R = (1 \times 0 + 2 \times 1 + 3 \times 2)/(1 + 2 + 3) = 8/6 = 1.33$ m.

**A 100 kg person stands on a 500 kg raft in still water and walks
2 m toward the front. How far does the raft move back?** The person
moves 2 m forward, so $100 \times 2 = 500 \times d$, giving
$d = 0.4$ m.

**A 1000 kg car is hit from behind by a 1500 kg truck that had
stopped. After the collision the combined vehicle moves at 4 m/s. What
was the truck's speed before?** Momentum: $1500 \times u = 2500 \times
4$, so $u = 6.7$ m/s.

**A firework explodes in mid-air. Why does the debris still fall
straight down?** Because the explosion is internal to the firework, so
the center of mass continues on its original path, and that path is
the parabola of a falling body.

**Does the center of mass of a system always coincide with the
center of mass of the people in it?** No. It depends on where the mass
is, and a person carrying a heavy object shifts the system's center of
mass towards the object.

## What to take away

The center of mass is the mass-weighted average position of everything
in a system, and it moves as if the whole system were a single particle
of the total mass. And because internal forces cannot change the total
momentum, the center of mass of an isolated system moves in a straight
line at constant speed. And that one idea handles explosions, recoils,
rowboats, skaters and space stations in one stroke.
