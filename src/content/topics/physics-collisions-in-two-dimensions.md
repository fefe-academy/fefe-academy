---
title: "Collisions in Two Dimensions"
level: 4
subject: physics
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A pool shot and a car crash at a crossroads obey the same law, written twice: once for each axis. With it you can find out afterward how fast somebody was driving."
---
At a crossroads, two cars have become one lump of metal, lying 11 meters from the middle of the intersection. There are two skid marks that meet, and then a single one that runs off at an angle. One driver says that he was doing 50. The other one says nothing. A police officer takes out a tape measure, a compass and a pocket calculator. An hour later, they know who was lying.

## One law, two equations

Momentum is a vector, so its conservation holds for each axis by itself:

$$
m_1v_{1x} + m_2v_{2x} = m_1v'_{1x} + m_2v'_{2x} \qquad m_1v_{1y} + m_2v_{2y} = m_1v'_{1y} + m_2v'_{2y}
$$

Choose the axes so that as much as possible is zero. Usually one of them lies along the velocity of one body before the collision.

How many things can you find out? On a line there was one equation. Here there are two, and if the collision is elastic, the energy gives you a third. But two bodies flying off have four components. So you always need one piece of information **from after the collision**, such as an angle. Two balls can hit each other fully or just graze, and no law knows that beforehand.

## They stick together

**Example 1.** Back at the crossroads. A car of 1,400 kg was driving east, and a van of 2,000 kg north. They got stuck together and slid off at 50° north of east, and came to a stop after 11 m. The coefficient of friction on that road is 0.70.

1. **After the crash.** Friction took all the energy: $\frac{1}{2}MV^2 = \mu Mgd$, so $V = \sqrt{2 \times 0.70 \times 9.8 \times 11} = 12.3$ m/s.
2. **East:** $1{,}400\,v_1 = 3{,}400 \times 12.3\cos 50°$, so $v_1 = 19.2$ m/s $= 69$ km/h.
3. **North:** $2{,}000\,v_2 = 3{,}400 \times 12.3\sin 50°$, so $v_2 = 16.0$ m/s $= 58$ km/h.

The car's driver was the one who had said 50.

![A car driving east and a van driving north meet at a crossroads and slide off together at fifty degrees. Beside it, the two momentum arrows add up to the arrow of the wreck.](/figures/crossroads.svg)

How much energy was lost? Before the crash they had $\frac{1}{2} \times 1{,}400 \times 19.2^2 + \frac{1}{2} \times 2{,}000 \times 16.0^2 = 514$ kJ, and after it $\frac{1}{2} \times 3{,}400 \times 12.3^2 = 257$ kJ. Half of it went into bending metal.

## Two equal balls

There's one result that pool players use without knowing it. A ball hits another one of the **same mass** that's at rest, and the collision is elastic. The masses cancel in both laws:

$$
\vec{v}_1 = \vec{v}'_1 + \vec{v}'_2 \qquad\text{and}\qquad v_1^2 = v_1'^2 + v_2'^2
$$

The first one says that the three arrows form a triangle. The second is the Pythagorean theorem. So the triangle has a right angle: **the two balls fly apart at 90°**, however they touched. The only exception is a head-on hit, where the first ball stops and the second one leaves with all of the speed.

**Example 2.** A pool ball comes in at 4.0 m/s and leaves at 30° from its first direction. Then the other one leaves at 60° on the other side. The speeds are the legs of the right triangle: $v'_1 = 4.0\cos 30° = 3.5$ m/s and $v'_2 = 4.0\sin 30° = 2.0$ m/s.

![A moving ball strikes a resting ball of the same mass. They leave along two lines that form a right angle, and the velocity arrows form a right triangle with the incoming velocity as its hypotenuse.](/figures/pool-angle.svg)

When nuclear physicists saw tracks in their cloud chambers that always opened at 90°, they knew that the particle that was hit had the same mass as the one that hit it. That's how you recognize one proton hitting another.

## Different masses

**Example 3.** A puck of 0.30 kg moves at 5.0 m/s and hits one of 0.20 kg at rest. The first leaves at 30° with 3.0 m/s. What does the second do?

- Along: $0.30 \times 5.0 = 0.30 \times 3.0\cos 30° + 0.20\,v'_{2x}$, so $v'_{2x} = \frac{1.50 - 0.779}{0.20} = 3.60$ m/s.
- Across: $0 = 0.30 \times 3.0\sin 30° - 0.20\,v'_{2y}$, so $v'_{2y} = 2.25$ m/s.
- Together: $v'_2 = \sqrt{3.60^2 + 2.25^2} = 4.25$ m/s, at $\tan^{-1}\frac{2.25}{3.60} = 32°$ on the other side.

Was it elastic? Before: $\frac{1}{2} \times 0.30 \times 25 = 3.75$ J. After: $1.35 + 1.81 = 3.16$ J. No, 16% is gone. You may only use the energy as an equation if the problem says that it's elastic.

## Your turn

**How many equations does the conservation of momentum give in a plane?** Two, one for each axis.

**Why isn't that always enough to know what happens after a collision?** There are more unknowns than equations. It depends on how squarely the bodies hit, so you need an angle or a speed from afterward.

**Two equal balls collide elastically, and one was at rest. At what angle do they fly apart?** At 90°, unless it was head-on.

**How do you find the speed of a wreck just after the crash?** From the length of its skid: friction took all of its kinetic energy.

**May you always use the conservation of kinetic energy?** No, only if the collision is elastic. Momentum is conserved either way.

## What to take away

In a plane, momentum is conserved on each axis, so you have two equations. For bodies that stick together, they give you everything. Otherwise you need a piece of data from after the collision, and the energy only helps if the collision is elastic. Equal masses in an elastic collision with one at rest fly apart at a right angle.
