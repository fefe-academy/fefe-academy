---
title: "Relative Motion: Boats, Planes and Rain"
level: 4
subject: physics
unit: "A"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Every velocity has two names attached: whose it is, and who is measuring. Write them down as letters, and boats, planes and raindrops all obey the same short equation."
---
In February 2019, the screens in the cabin of a passenger jet over Pennsylvania showed a speed of 1,289 km/h. That's faster than sound. Nobody heard a bang, the wings didn't tremble, and the coffee stayed in the cups. The plane hadn't broken any record with its engines either. It was flying at its usual 900 km/h, in air that was itself rushing east at almost 400. Both numbers are true. They just answer different questions.

## Names for velocities

Most mistakes in these problems come from writing $v$ three times for three different things. So give every velocity two letters: first the body, then the frame it's measured from. $\vec{v}_{PA}$ is the plane with respect to the **air**, $\vec{v}_{AG}$ is the air with respect to the **ground**, which is the wind, and $\vec{v}_{PG}$ is the plane with respect to the ground. Then

$$
\vec{v}_{PG} = \vec{v}_{PA} + \vec{v}_{AG}
$$

Look at the letters. The two in the middle are equal and drop out, and the outer ones remain. If the letters don't fit together like dominoes, the equation is wrong, and you can see that before you've calculated anything. There's a second rule, for turning around: $\vec{v}_{AB} = -\vec{v}_{BA}$.

And accelerations? If one frame moves at constant velocity with respect to the other, the acceleration is **the same** in both. That's why Newton's laws work on a steady ship as well as on the shore.

## Where do I have to aim?

There are two typical questions. In the easy one, you know where the nose points and ask where you end up. Then you just add. In the other, you know where you want to go and ask where the nose has to point. There, the **direction of the sum** is given, and the magnitude of one of the parts.

**Example 1.** A pilot wants to fly exactly north. The plane does 300 km/h in the air, and the wind blows from the west toward the east at 90 km/h. What heading does the pilot need, and how fast is the plane over the ground?

1. Across: the plane's own velocity has to cancel the wind. $300\sin\alpha = 90$, so $\sin\alpha = 0.30$ and $\alpha = 17.5°$ to the west of north.
2. Along: $300\cos\alpha = 286$ km/h.

So the plane flies north with its nose turned away, a little sideways like a crab. When you watch a landing in a strong side wind, you can see it.

![A triangle of velocities. The plane's velocity in the air points to the left of north, the wind arrow points east, and their sum points exactly north.](/figures/wind-triangle.svg)

**Example 2.** And the trip back? South, the same correction, the same 286 km/h. In still air it would be 300 both ways. So a side wind always costs time, going and coming. With a wind along the route, it's 390 one way and 210 the other, and that doesn't even out either: for 300 km each way you need $\frac{300}{390} + \frac{300}{210} = 2.20$ h instead of 2. The slow part lasts longer, so it weighs more.

## Why does rain hit your face?

It's raining without any wind, straight down. You start to walk, and suddenly your coat is wet in front. Ask for the rain with respect to you: $\vec{v}_{RY} = \vec{v}_{RG} + \vec{v}_{GY} = \vec{v}_{RG} - \vec{v}_{YG}$. So you **subtract** your own velocity. In your frame the drops have a horizontal part, coming at you.

**Example 3.** Drops fall at 8.0 m/s, and you ride a bike at 6.0 m/s. In your frame they come at an angle with $\tan\theta = \frac{6.0}{8.0}$, which is 37° from the vertical, and at $\sqrt{64 + 36} = 10$ m/s. Tilt your umbrella forward by 37°.

Astronomers have to do the same with starlight. Because the Earth moves at 30 km/s, a telescope has to be tilted forward by a tiny angle, $\frac{30}{300{,}000}$ of a radian. James Bradley noticed it in 1728, and with that the motion of the Earth was proved for the first time.

![On the left a person stands still with the umbrella straight up while the rain falls vertically. On the right the person rides a bike, the rain comes slanted from the front, and the umbrella is tilted forward.](/figures/rain-umbrella.svg)

## Who passes closest?

When two bodies move along crossing lines, don't follow both of them. Sit on one. From there, the other one travels in a straight line with the **relative velocity**, and the question of how close it gets is pure geometry: the distance from a point to a line.

**Example 4.** Ship A is at the origin and sails east at 6.0 m/s. Ship B is 5,000 m to the north and sails south at 8.0 m/s. Seen from A, B moves with $\vec{v}_{BA} = (-6.0, -8.0)$ m/s, so at 10 m/s. Its position is $(-6t,\; 5{,}000 - 8t)$. The distance is smallest when that arrow is perpendicular to the velocity:

$$
(-6t)(-6) + (5{,}000 - 8t)(-8) = 0 \quad\Rightarrow\quad 100t = 40{,}000 \quad\Rightarrow\quad t = 400 \text{ s}
$$

Then B is at $(-2{,}400,\; 1{,}800)$ m, at a distance of 3,000 m. That's close for a tanker, and far enough.

## Your turn

**What do the two letters in $\vec{v}_{BR}$ mean?** The velocity of body B, measured by someone in the frame R.

**You know $\vec{v}_{BR}$ and $\vec{v}_{RG}$. How do you get $\vec{v}_{BG}$?** Add them. The letter R in the middle drops out.

**Does a wind from the side change how long a flight takes?** Yes. Part of the plane's speed is used up to cancel the wind, so less is left for the route.

**A ball is dropped inside a train moving at constant velocity. Do a passenger and someone on the platform measure the same acceleration?** Yes, 9.8 m/s² downward for both. Only the velocities and the paths differ.

**How do you find out how close two ships will get?** Take the frame of one of them. In it the other moves in a straight line, and you look for the point of that line nearest to you.

## What to take away

Give every velocity two letters, the body and the observer, and chain them: $\vec{v}_{PG} = \vec{v}_{PA} + \vec{v}_{AG}$. To find a heading, make the part across the route cancel. To see what a moving person sees, subtract that person's velocity. Accelerations are the same in all frames that move at constant velocity with respect to each other.
