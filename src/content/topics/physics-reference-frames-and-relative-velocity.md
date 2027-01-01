---
title: "Reference Frames and Relative Velocity"
level: 3
subject: physics
unit: "A"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You are sitting still and flying around the Sun at 30 km/s, both at once. Motion only makes sense when you say with respect to what, and then velocities can be added and subtracted."
---
You're on a train in a station. Through the window you see another train, and suddenly you start to move. Or is it the other one? For two or three seconds you honestly can't tell. Then the last car of the other train goes past, the platform appears, and it's standing still, just like you. Your eyes weren't wrong. You had asked a question that has no answer.

## What is a reference frame?

It's the body that you decide to call "at rest", together with axes to measure positions and a clock. Every position and every velocity is measured **with respect to** a reference frame. If you change the frame, the numbers change.

Right now you're at rest with respect to your chair. With respect to the center of the Earth, you're going around at up to 465 m/s. With respect to the Sun, you're traveling at 30,000 m/s. All three are true.

There's no frame that is *really* at rest. Nobody has ever found one, and the laws of physics work just as well on a smooth train as on the platform. Galileo noticed it with a ship. Shut yourself in a cabin below deck, he wrote, and watch a fly or a dripping bottle. You won't be able to tell whether the ship is sailing or anchored, as long as it goes straight and steady.

Such frames, which move at constant velocity, are called **inertial**. When a bus brakes, it's no longer one: you feel yourself thrown forward, although nobody has pushed you.

## Does the path depend on the frame too?

It does. Sit on a moving train and drop a ball. You see it fall straight down. Somebody on the platform sees it fall **and** move forward with the train, along a curve. It's one ball and one fall, seen in two frames. Both are right, and both will agree on when it hits the floor.

![The same falling ball drawn twice. Inside the train it drops in a straight vertical line. Seen from the platform it follows a curve, because the train moves forward while the ball falls.](/figures/twoframes.svg)

## How do you add velocities on a line?

Call the velocity of a body with respect to the ground $v_{b}$, and the velocity of the vehicle $v_{f}$ (the moving frame). If $v'$ is what a passenger measures, then

$$
v_b = v' + v_f
$$

**Example 1.** You walk at 1.5 m/s toward the front of a train that is going at 40 m/s. With respect to the ground, you move at $1.5 + 40 = 41.5$ m/s. If you walk toward the back, $v' = -1.5$ m/s, and it's 38.5 m/s. You're still going forward, only a little less.

To find what one body sees of another, **subtract**. The velocity of B as seen from A is

$$
v_{BA} = v_B - v_A
$$

**Example 2.** Two cars travel in the same direction, one at 30 m/s and behind it another at 34 m/s. Seen from the slow one, the fast one approaches at $34 - 30 = 4$ m/s. If they drive toward each other, one velocity is negative: $34 - (-30) = 64$ m/s. That's why you have so little time when you overtake, and why a head-on crash is so terrible.

This trick makes many problems short. If the slow car is 200 m ahead, don't follow both of them along the road. Get into the slow one. From there, you're at rest and the other comes at 4 m/s, so it takes $\frac{200}{4} = 50$ s.

## What if they aren't on the same line?

Then the velocities add as **vectors**.

**Example 3.** A boat heads straight across a river 120 m wide at 4.0 m/s. The current flows at 3.0 m/s. 

1. The two velocities are at right angles: $v = \sqrt{4.0^2 + 3.0^2} = 5.0$ m/s with respect to the bank.
2. To cross, only the part that points across counts: $t = \frac{120}{4.0} = 30$ s.
3. In that time the current carries it $3.0 \times 30 = 90$ m downstream.

Notice the surprise in step 2. The current doesn't change the crossing time at all. It only changes where you land.

If you want to land exactly opposite, you have to aim a little upstream, so that part of your velocity cancels the current. Then only $\sqrt{4.0^2 - 3.0^2} = 2.6$ m/s are left for crossing, and you need 45 s. Birds and pilots do this in the wind all the time.

## Is it always true?

For trains, boats and planes, yes. But light doesn't play along. Its speed is the same for everybody, no matter how fast they move. That discovery broke this simple rule for very high speeds, and out of the pieces came the theory of relativity. At the speed of a train the error is so small that no instrument on board could notice it.

## Your turn

**Why is "the book is at rest" an incomplete sentence?** Because it doesn't say with respect to what. It's at rest with respect to the table and moving with respect to the Sun.

**What is an inertial frame?** One that moves at constant velocity or is at rest. In it no strange pushes appear.

**Two cyclists ride toward each other at 6 m/s and 8 m/s. How fast do they approach?** $8 - (-6) = 14$ m/s.

**You walk backward in a train at the same speed at which it moves forward. How does somebody on the platform see you?** At rest. The two velocities cancel.

**Does a current along the river make the crossing longer if you aim straight across?** No. It only carries you downstream. The time depends on the part of the velocity that points across.

## What to take away

Every velocity is measured with respect to a reference frame, and no frame is the true one. The velocity with respect to the ground is the one measured in the moving frame plus the velocity of the frame. What one body sees of another is the difference of their velocities. In two dimensions, add them as vectors.
