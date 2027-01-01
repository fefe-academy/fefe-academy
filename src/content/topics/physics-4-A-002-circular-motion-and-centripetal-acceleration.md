---
title: "Circular Motion and Centripetal Acceleration"
level: 4
subject: physics
unit: "A"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Constant speed is not constant velocity. That single fact is why a stone on a string, a car on a roundabout and a space station are all accelerating."
---
What do a stone on a string, a car going around a roundabout, and a satellite overhead all have in common? They are all doing the same thing: moving at a steady speed around a circle.

That last word is the problem. The speed is constant, but the
velocity is not, because velocity is a vector and a direction that keeps
changing is a changing velocity. A changing velocity means an
acceleration.

## Why is constant speed not constant velocity?

**In uniform circular motion the speed is constant but the velocity
changes direction continuously, so the object is accelerating toward
the center of the circle at every instant.**

The acceleration points inward, along the radius, and it is called
the centripetal acceleration. The force that produces it is called
the centripetal force.

**Here is the trap worth naming: there is no new kind of force called
"centripetal force".** It is a name for the net force on the object,
whatever happens to supply it. A string pulling on a stone supplies it.
Friction between the tires and the road supplies it for a car. Gravity
supplies it for a satellite. The inward component of the normal reaction
supplies it on a banked road. The tilted lift of the wings supplies it
for a turning airplane.

## What is the inward acceleration?

The size of the acceleration follows from a single piece of reasoning.
Take an object going around a circle of radius $r$ at speed $v$. If it
went straight on for a time $\Delta t$, it would cover $v \Delta t$ and
end up outside the circle by about $v^2 \Delta t^2 / (2r)$. To stay on
the circle it has to fall inward by that distance, and a steady
acceleration $a$ moves something $\frac{1}{2}a\Delta t^2$ in that time.
Set the two equal and $\Delta t$ cancels:

$$
a_c = \frac{v^2}{r}
$$

The same thing can be written using the angular velocity
$\omega = 2\pi f = 2\pi / T$, which is the rate at which the angle
sweeps around:

$$
a_c = \omega^2 r
$$

Newton's second law then gives the force needed:

$$
F_c = \frac{m v^2}{r}
$$

## How do you work through the roundabout example?

Now some numbers. A 1200 kg car goes around a roundabout of radius
40 m at a steady 15 m/s.

**Step one, the inward acceleration.**

$$
a_c = \frac{v^2}{r} = \frac{(15 \text{ m/s})^2}{40 \text{ m}} = \frac{225 \text{ m}^2/\text{s}^2}{40 \text{ m}} = 5.6 \text{ m/s}^2
$$

That is worth converting into something familiar. It is:

$$
\frac{5.6 \text{ m/s}^2}{9.81 \text{ m/s}^2} = 0.57 \, g
$$

**The tires must supply a sideways force equal to 0.57 of the
car's weight.** The maximum sideways friction force is $\mu N$, and
the normal force on a flat road is just the weight, $N = mg$.

$$
\mu \geq \frac{a_c}{g} = 0.57
$$

That is why you slow down for a roundabout, and why a rally car on
a gravel hairpin loses so much speed. It is not the corner that is
dangerous. It is the speed.

**Step two, the force itself.**

$$
F = m a_c = 1200 \text{ kg} \times 5.625 \text{ m/s}^2 = 6750 \text{ N}
$$

## How do you work through the space station example?

Now a case where the inward force is supplied by something you
cannot see. The International Space Station orbits 400 km above the
Earth, so the radius of its circular path is $6.771 \times 10^6$ m, and
it goes around once every 92.5 minutes, which is 5550 s.

**Step one, the orbital speed.**

$$
v = \frac{2\pi r}{T} = \frac{2\pi \times 6.771 \times 10^6 \text{ m}}{5550 \text{ s}} = 7665 \text{ m/s}
$$

**Step two, the inward acceleration.**

$$
a_c = \frac{v^2}{r} = \frac{(7665 \text{ m/s})^2}{6.771 \times 10^6 \text{ m}} = 8.68 \text{ m/s}^2
$$

**Now compare that with the gravitational acceleration at that
altitude.**

$$
\frac{GM}{r^2} = \frac{3.986 \times 10^{14} \text{ m}^3/\text{s}^2}{(6.771 \times 10^6 \text{ m})^2} = 8.69 \text{ m/s}^2
$$

**They agree to within about 0.2 percent, and the small gap comes from
rounding the height and the period.** That is not a coincidence. The
station is falling, continuously, around the Earth. Gravity is supplying
the centripetal force, and the station never hits the ground only
because it keeps missing sideways. That is exactly why the astronauts
inside float, and anyone inside a freely falling elevator would float in
the same way from the first instant.

## Where does the inward force come from?

On a flat road the inward force has to come from friction, and
friction has a limit. On a banked road the geometry does the work
instead. If the road is banked at an angle $\phi$, then the inward
component of the normal reaction alone can supply the centripetal
force, with no friction at all.

**The condition for that is:**

$$
\tan\phi = \frac{v^2}{rg}
$$

Here is a real number. A highway curve of radius 200 m is banked at 15
degrees. The design speed for which no sideways friction is needed is:

$$
v = \sqrt{rg\tan\phi} = \sqrt{200 \text{ m} \times 9.81 \text{ m/s}^2 \times \tan 15^\circ} = \sqrt{525.6 \text{ m}^2/\text{s}^2} = 22.9 \text{ m/s}
$$

22.9 m/s is 82.5 km/h, which is a sensible design speed for a
curve like that. Drive it faster than that and the tires have to make
up the difference.

## What is the fastest speed a flat bend allows?

The friction limit turns the same equation into a speed limit:

$$
v_{\max} = \sqrt{\mu g r}
$$

### How do you calculate the fastest flat-bend speed?

A parking lot bend has a radius of 30 m, and dry asphalt gives
$\mu = 0.70$.

*Step one, find the question:* the fastest speed that holds the line, in
meters per second.

*Step two, the givens:* $\mu = 0.70$, $g = 9.81$ m/s², and $r = 30$ m.

*Step three, the equation:* $v_{\max} = \sqrt{\mu g r}$.

*Step four, the arithmetic:* $v_{\max} = \sqrt{0.70 \times 9.81 \times 30} = \sqrt{206.0} = 14.4$ m/s,
which is 51.7 km/h.

*Step five, the check:* at 10 m/s the inward acceleration is 3.3 m/s²,
inside the 6.9 m/s² the tires can supply, and at 15 m/s it is 7.5 m/s²,
outside it.

## What can the equation not tell you?

The acceleration $v^2/r$ has no mass in it, so a loaded truck and a
small car need the same grip at the same speed. It does not promise
the tires can supply the force, and that is the whole reason a bend has a
speed limit.

## Your turn

**A speedometer shows a steady 60 km/h all the way around a bend. Is
the car accelerating?** Yes. Its speed is constant but its direction is
not, so its velocity is changing and the acceleration is $v^2/r$
toward the center of the circle.

**What is the inward acceleration of a body on a circle of radius
10 m moving at 5 m/s?** $v^2/r = 25/10 = 2.5$ m/s².

**A cyclist leans into a corner. What supplies the centripetal
force?** The sideways component of the force the road exerts on the
tires, which is friction. That is why the lean has to match the
speed.

**The space station is 400 km up, where gravity is still 8.69 m/s². Why
do the astronauts inside it float?** Because the station is in free
fall. Gravity is what supplies its centripetal acceleration, so
everything inside falls at exactly the same rate as the walls.

**Does the centripetal force do work on the object?** No. It is
always perpendicular to the instantaneous velocity, and a force
perpendicular to the motion changes the direction of the velocity but
never its size.

## What to take away

A body moving around a circle at constant speed is accelerating
continuously, inward, at $v^2/r$, and the inward net force is called the
centripetal force. There is nothing mysterious about it: it is whatever
force happens to point inward, and it does no work, because it never
changes the speed. The International Space Station is the cleanest
demonstration of all, because gravity there supplies exactly the
acceleration the circle requires.
