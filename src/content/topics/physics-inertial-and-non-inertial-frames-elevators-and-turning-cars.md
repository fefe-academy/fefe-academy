---
title: "Inertial and Non-Inertial Frames: Elevators and Turning Cars"
level: 4
subject: physics
unit: "B"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When your seat accelerates, things seem to be pushed by forces that nobody exerts. You can avoid these forces, or you can use them to make a problem shorter."
---
Tie a helium balloon to the floor of a car, close the windows and step on the gas. You're pressed back into your seat. The handbag slides backward. And the balloon? It leans **forward**, as if it couldn't wait. When you turn left, everybody is thrown to the right, and the balloon leans to the left. It seems to break the law that everything else obeys. In fact it's the only passenger who shows you what's really happening.

## Two ways of telling the same story

A frame is **inertial** if a body that nobody pushes stays at rest or moves in a straight line at constant velocity. The ground is one, near enough. So is a train on a straight track at constant speed. Newton's laws hold in such frames just as you know them.

A car that speeds up, brakes or turns isn't inertial. A ball on its floor starts to roll by itself. There are two ways to deal with that.

**From outside.** Stand on the sidewalk. The car accelerates, and the ball stays behind because nothing pushes it. There's no strange force at all.

**From inside.** You want to use the car as your frame. Then you have to add to every body a force

$$
\vec{F}_{\text{in}} = -m\,\vec{a}_{\text{frame}}
$$

It's called an **inertial force**, or a fictitious one. It points against the acceleration of the frame and is proportional to the mass. Once you've added it, Newton's second law works inside too. Just don't mix the two stories. Most mistakes come from drawing an inertial force in a diagram that was made from the sidewalk.

## How much do you weigh in an elevator?

A scale doesn't measure your weight. It measures how hard it has to push you up, the normal force $F_N$. From outside, with the positive direction up:

$$
F_N - mg = ma \quad\Rightarrow\quad F_N = m(g + a)
$$

**Example 1.** You have a mass of 70 kg, and the elevator accelerates at 1.5 m/s².

| Situation | $a$ (m/s²) | $F_N$ (N) |
|---|---|---|
| at rest, or moving at constant velocity | 0 | 686 |
| starting upward, or braking on the way down | +1.5 | 791 |
| starting downward, or braking on the way up | −1.5 | 581 |
| the cable breaks | −9.8 | 0 |

Notice the second row. It doesn't matter which way you're **moving**. A scale can't tell up from down, only how the velocity is changing. And in the last row, you float. Astronauts float for the same reason. They're in free fall all the time.

![Four elevators side by side, each with a person on a scale. Arrows show the acceleration and the normal force: equal to the weight at rest, longer when accelerating up, shorter when accelerating down and missing in free fall.](/figures/elevator-scale.svg)

## A pendulum as an accelerometer

**Example 2.** A key hangs from a thread inside a car. The car accelerates at 2.0 m/s² on a level road, and the thread leans back at a steady angle. What angle?

*From outside.* The key accelerates with the car. The tension $T$ has to do both jobs: its vertical part holds the key, $T\cos\theta = mg$, and its horizontal part accelerates it, $T\sin\theta = ma$. Divide one by the other: $\tan\theta = \frac{a}{g}$.

*From inside.* The key is at rest. Three forces cancel: the weight down, the inertial force $ma$ backward and the tension. So $\tan\theta = \frac{ma}{mg} = \frac{a}{g}$.

It's the same, as it has to be: $\theta = \tan^{-1}\frac{2.0}{9.8} = 11.5°$. With a thread and a protractor you can measure the acceleration of any bus.

Inside the car, it's as if gravity had tilted and become a little stronger: $g' = \sqrt{g^2 + a^2}$. A glass of water shows it too, since its surface stays perpendicular to that new "down". And now the balloon makes sense. A balloon goes **up**, against gravity. If "down" tilts backward, "up" tilts forward. The heavy air collects at the back of the car, and it pushes the light balloon to the front.

![Inside an accelerating car a hanging key leans backward, a balloon leans forward by the same angle, and the water in a glass is tilted. An arrow shows the effective gravity pointing down and back.](/figures/tilted-gravity.svg)

## Turning cars and the force that isn't there

In a curve, the car accelerates toward the center. So from inside, there's an inertial force outward, $\frac{mv^2}{r}$, and it has a famous name: the **centrifugal force**.

**Example 3.** You sit in a car that takes a curve with a radius of 50 m at 54 km/h, or 15 m/s. The acceleration is $\frac{225}{50} = 4.5$ m/s². You feel pushed outward with $70 \times 4.5 = 315$ N, almost half your weight.

Seen from above, there's nobody pushing outward. Your body just wants to go straight on, and the car turns under you, until the seat belt or the door pushes you **inward**. If the door flew open, you'd leave in a straight line along the tangent, and not straight away from the center.

## Is the Earth itself inertial?

Not quite. It turns, so at the equator you feel a tiny centrifugal force, which takes 0.3% off your weight. On a spinning frame, moving bodies also seem to drift sideways. This is the Coriolis effect, and it's what makes storms turn. For a ball, an elevator or a car, you can forget about both.

## Your turn

**What does a bathroom scale really measure?** The normal force, that is, how hard it has to push you upward.

**An elevator is moving up and slowing down. Do you feel heavier or lighter?** Lighter. Its acceleration points down.

**Who exerts an inertial force on you?** Nobody. It only appears because you describe the motion from an accelerated frame, so there's no reaction to it.

**May you draw the centrifugal force if you're watching from the sidewalk?** No. From there, only the forces that other bodies exert exist, and together they point toward the center.

**Why does a helium balloon lean forward when the car speeds up?** In the car, effective gravity points down and backward, and a balloon moves against it, up and forward. The denser air collects at the back.

## What to take away

In an inertial frame, every force comes from some other body. In a frame that accelerates, you have to add $-m\vec{a}$ to each body, and then you can use Newton's laws inside it. A scale in an elevator shows $m(g + a)$, where what counts is the acceleration and not the direction of motion. The centrifugal force exists only for those who are turning.
