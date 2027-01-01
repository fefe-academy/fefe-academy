---
title: "Uniform Circular Motion: Period, Frequency and Angular Speed"
level: 3
subject: physics
unit: "A"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A wheel, a satellite, the hands of a clock. Describe any steady turn with a few quantities, and find out why it has acceleration although its speed never changes."
---
All the horses on a merry-go-round take the same time to complete a turn. But those on the outside travel a longer circle, so they go faster. Do they or don't they move at the same speed? It depends on what you call speed. For things that turn we need two: one that counts meters and another that counts angles.

## What are the period and the frequency?

In **uniform circular motion** a body follows a circle at a constant speed.

The **period** $T$ is the time of one complete turn, in seconds. The **frequency** $f$ is the number of turns per second, in hertz (Hz). Each is the inverse of the other:

$$
f = \frac{1}{T}
$$

If a wheel makes 5 turns per second, each one lasts $\frac{1}{5} = 0.2$ s. Engines are described in revolutions per minute, rpm. Divide by 60 to get hertz: 3,000 rpm are 50 Hz.

## What is the angular speed?

It is the angle turned per unit of time:

$$
\omega = \frac{\Delta\theta}{\Delta t} = \frac{2\pi}{T} = 2\pi f
$$

The angle is measured in **radians**. One radian is the angle whose arc is as long as the radius. A complete turn is $2\pi$ radians, 360°, so 1 rad is about 57.3°. The letter $\omega$ is the Greek omega.

All the horses of the merry-go-round have the same $\omega$. They turn together.

### Why radians and not degrees?

Because with radians the arc is simply $s = \theta \cdot r$. The number of radians is the number of radii that fit along the arc. With degrees you would have to carry a factor of $\frac{\pi}{180}$ everywhere.

## How are both speeds related?

The **linear speed** $v$ is the usual one, meters per second along the circle. In one turn the body travels the circumference $2\pi r$ in a time $T$:

$$
v = \frac{2\pi r}{T} = \omega r
$$

The horses on the outside have a larger $r$ and a larger $v$. If you sit twice as far from the center, you go twice as fast.

**Example 1.** A merry-go-round makes one turn every 12 s. Find the speed of a horse at 2 m and of another at 5 m from the center.

$\omega = \frac{2\pi}{12} = 0.524$ rad/s. The inner one: $0.524 \times 2 = 1.05$ m/s. The outer one: $0.524 \times 5 = 2.62$ m/s.

**Example 2.** The wheels of a car have a radius of 30 cm. How many turns per second do they make at 108 km/h? If the wheel doesn't slip, a point on its rim turns at the speed of the car, 30 m/s. $\omega = \frac{30}{0.3} = 100$ rad/s, and $f = \frac{100}{2\pi} = 15.9$ Hz.

### What is the equation of the angle?

It is the same as in uniform motion along a line, with angles instead of meters: $\theta = \theta_0 + \omega t$. Everything you know about meetings and chases is useful here too.

## Does it have acceleration?

The speed is constant, but the **velocity** is a vector and its direction changes all the time. Any change of velocity requires an acceleration. This one points to the **center** of the circle, and it is called **centripetal**:

$$
a_c = \frac{v^2}{r} = \omega^2 r
$$

![A body on a circle, with its velocity drawn along the tangent and its centripetal acceleration drawn toward the center.](/figures/circular.svg)

The velocity is always **tangent** to the circle, perpendicular to the radius. If the string breaks, the stone leaves along that tangent, in a straight line. It doesn't fly directly away from the center.

**Example 3.** A car takes a curve with a radius of 50 m at 54 km/h. $v = 15$ m/s, so $a_c = \frac{225}{50} = 4.5$ m/s², almost half of $g$. At 108 km/h it would be four times as large, 18 m/s², and no ordinary tire could provide it.

## How are two connected wheels related?

**With a belt or a chain**, the points on both rims move at the same linear speed, because the chain doesn't stretch: $\omega_1 r_1 = \omega_2 r_2$. The small wheel turns faster.

**On the same axle**, both wheels turn together, with the same $\omega$. The big one has a greater linear speed at its rim.

**Example 4. The bicycle.** You pedal at 1 turn per second. The front chainring has a radius of 10 cm, the rear sprocket 4 cm and the wheel 35 cm. The chain: $f_2 = 1 \times \frac{10}{4} = 2.5$ turns per second. The wheel is on the same axle as the sprocket: $v = 2\pi \times 2.5 \times 0.35 = 5.5$ m/s, about 20 km/h.

## Your turn

**What is the period of a motor that turns at 1,200 rpm?** $1{,}200$ rpm are 20 turns per second, so $T = \frac{1}{20} = 0.05$ s.

**Two points of a disc are at different distances from the center. Which quantity do they share?** The angular speed, together with the period and the frequency. The outer point has a greater linear speed.

**Why is there acceleration if the speed is constant?** Because the velocity changes direction all the time. The centripetal acceleration produces that change.

**In which direction does a stone fly if the string that makes it turn breaks?** Along the tangent to the circle at that point, the direction of its velocity at that moment.

**Two wheels are joined by a belt. Which one turns faster, the large one or the small one?** The small one. The rims have the same linear speed, and with a smaller radius it needs more turns.

## What to take away

The period is the time of one turn and the frequency the number of turns per second. The angular speed, $2\pi/T$, is the same for the whole object, while the linear speed $\omega r$ grows with the distance to the center. The velocity follows the tangent. Since it changes direction, there is a centripetal acceleration $v^2/r$ toward the center. A belt makes linear speeds equal, and an axle makes angular speeds equal.
