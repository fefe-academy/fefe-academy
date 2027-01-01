---
title: "The Center of Mass and Conservation in Many-Body Systems"
level: 4
subject: physics
unit: "C"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Replace a sprawling tangle of bodies with one point, and a problem that looked impossible becomes a single line of arithmetic."
---
What makes momentum conservation hard to apply to many objects? Momentum
conservation is easy to apply to two objects, but it is much harder to
apply to the twelve people in a rowboat, or the twenty people on a cart,
or the entire contents of a car that has hit a tree.

The solution to that difficulty is a single idea: replace the whole
mess with one point.

## What is the center of mass?

**The center of mass of a system of particles is the unique point at
which the weighted relative positions of the distributed mass sum to
zero.**

For a collection of point masses, it is simply the mass-weighted
average of their positions:

$$
\vec{R} = \frac{\sum_i m_i \vec{r}_i}{\sum_i m_i}
$$

For a body of uniform density it is at the centroid, which is the
geometric center. For any rigid body, whatever its density, the center
of mass stays at the same place in the body.

**Here is the useful property: the center of mass of a system moves
as though the entire mass of the system were concentrated at that
point, acted on by the total external force.**

**Newton proved it in the *Principia* in 1687: the pushes and pulls that
the bodies in a system give one another never change the motion of their
shared center of mass.**

That single sentence is why the center of mass is the right place
to do the bookkeeping.

## How do you solve the example of a person walking on a raft?

Now a real problem. A 60 kg person stands at the front of a 180 kg raft
of length 4.0 m, which is floating in still water. Then the person walks
to the back.

**Step one, find the center of mass before the walk.** Take the origin
at the front of the raft. The raft's own center is at 2.0 m, so the
center of mass is:

$$
\vec{R} = \frac{60 \times 0 + 180 \times 2.0}{60 + 180} = \frac{360}{240} = 1.5 \text{ m}
$$

**Step two, find it after the walk, measured from the front of the raft
again.** The person is now at 4.0 m:

$$
\vec{R} = \frac{60 \times 4.0 + 180 \times 2.0}{60 + 180} = \frac{240 + 360}{240} = 2.5 \text{ m}
$$

**Step three, use the fact that the center of mass does not move.** The
raft is floating in still water, and if you ignore the slight drag of
the water, the only horizontal forces are internal to the person-raft
system. The center of mass must stay at 1.5 m from where the front of
the raft began.

Let the raft slide the opposite way to the walk by $d$. The person, who
is at 4.0 m from the raft's front, is now at $4.0 - d$ in the original
frame, and the raft's center is at $2.0 - d$.

$$
\frac{60(4.0 - d) + 180(2.0 - d)}{240} = 1.5
$$

$$
\frac{240 - 60d + 360 - 180d}{240} = 1.5
$$

$$
600 - 240d = 360
$$

$$
d = 1.0 \text{ m}
$$

**The raft has slid 1.0 m the opposite way.** You can check the result
without any algebra at all. The 60 kg person walked 4 m along the raft,
which is 3 m over the water, while the 180 kg raft slid 1 m the other
way. $60 \times 3$ and $180 \times 1$ are both 180, so the center of
mass has not moved.

## What happens when an outside force acts on the system?

The raft is the easy case, because the center of mass simply does not
move. **When there is a net external force, the center of mass
accelerates, and that acceleration is given by Newton's second law
applied to the whole system:**

$$
\vec{a}_{\text{cm}} = \frac{\vec{F}_{\text{external}}}{M_{\text{total}}}
$$

That gives a wonderfully useful shortcut for explosions and
collisions.

**Here is the classic example.** A 10 kg firework shell is flying at 20
m/s when it bursts into two pieces of 5 kg each. One piece carries on in
the same direction at 50 m/s. The question is: what does the other piece
do?

The answer comes from momentum. The total before the burst was
$10 \times 20 = 200$ kg·m/s. The first piece carries $5 \times 50 = 250$
kg·m/s, so the second must carry $200 - 250 = -50$ kg·m/s, which means
it moves backward at 10 m/s. The average velocity of the two equal
pieces is still 20 m/s. That is the point: **an explosion cannot change
the motion of the center of mass.** The center of mass continues along
exactly the same path it was on before, whatever the pieces do.

**A second classic example.** A 60 kg person stands on a 5 kg sled on
smooth ice and throws a 1 kg ball forward at 20 m/s. The question is:
what happens to the sled?

The answer uses momentum. The total momentum before is zero, so after it
must be zero. If the ball goes forward at 20 m/s, then the person and
the sled must go backward, and:

$$
1 \times 20 + 65 \times v_{\text{sled+person}} = 0
$$

$$
v_{\text{sled+person}} = -0.31 \text{ m/s}
$$

**The person and the sled recoil at 0.31 m/s, backward, and they slide
away slowly while the ball flies off quickly.** That is the same
conservation law that makes a rocket work, and that makes a garden hose
push back against your hand.

## Where is the center of mass in space?

The most striking use of the idea is in space, where there is no ground
to push against and almost nothing to slow things down.

**In the absence of external forces, the center of mass of a system
moves at constant velocity, in a straight line.** Every part of
the system may be doing something quite different, and none of it
changes the center of mass.

If an astronaut holding on to the International Space Station throws a
bag away, the station and the astronaut drift very slightly the opposite
way. Gravity is still pulling on all of them, so the center of mass of
the station, the astronaut and the bag carries on around exactly the
same orbit.

**This is why the space station does not fly off when an astronaut moves
along it.** The station and the astronaut are falling around the Earth
together, moving sideways fast enough to keep missing it. When the
astronaut floats from one end to the other, the station shifts a tiny
distance the opposite way, and their shared center of mass stays on the
same orbit.

## Your turn

**Three masses of 1 kg, 2 kg and 3 kg sit at 0 m, 1 m and 2 m. Where
is the center of mass?** $R = (1 \times 0 + 2 \times 1 + 3 \times 2)/(1 + 2 + 3) = 8/6 = 1.33$ m.

**A 100 kg person on a 500 kg raft walks 2 m along it toward the front.
How far does the raft slide back?** The person moves $2 - d$ over the
water while the raft moves $d$ the other way, so
$100 \times (2 - d) = 500 \times d$, and $d = 0.33$ m.

**A 1500 kg truck rolls into the back of a 1000 kg car that is standing
still, and the two move off locked together at 4 m/s. What was the
truck's speed before?** Momentum: $1500 \times v_1 = 2500 \times 4$, so
$v_1 = 6.7$ m/s.

**A firework bursts in mid-air. What path does the center of mass of the
pieces follow?** The parabola the firework was already on. The burst is
internal to the firework, and gravity is still the only outside force,
apart from the drag of the air.

**You pick up a heavy suitcase in your right hand. What happens to the
center of mass of you and the suitcase together?** It moves toward the
suitcase, because the center of mass depends on where all of the mass
is. That is why you lean the other way.

## What to take away

The center of mass is the mass-weighted average position of everything
in a system, and it moves as if the whole system were a single particle
of the total mass. Because internal forces cannot change the total
momentum, the center of mass of an isolated system moves in a straight
line at constant speed. That one idea handles explosions, recoils,
rowboats, skaters and space stations in one stroke.
