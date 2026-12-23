---
title: "Motion in Two Dimensions: The Parabola of a Thrown Ball"
level: 4
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A thrown ball traces a parabola. Split the flight into two straight-line problems and the curve becomes arithmetic you can do in your head."
---
What happens to a ball after it leaves your foot? From that moment on,
its flight is really two separate problems: one going sideways at a
constant speed, and one going up and down at a constant acceleration.

Put those two answers together and you get the whole curve. A
two-dimensional problem has come apart into two one-dimensional ones,
and you already know how to solve both.

## Why are horizontal and vertical motion independent?

**Galileo set out the principle of compound motion in 1638: the
horizontal and vertical parts of a projectile's motion are independent,
so each one can be solved on its own and the results combined.**

That independence is not an approximation. It follows from Newton's
second law. Once the ball is in the air, the only force acting on it is
gravity, and gravity acts straight down. A force that acts straight down
cannot change the horizontal velocity, because any change in momentum
has to point along the force.

The horizontal motion is uniform motion, at constant speed:

$$
v_x = v_0 \cos\theta
$$

The vertical motion is uniformly accelerated motion, with
acceleration $g$ acting downward:

$$
v_y = v_0 \sin\theta - gt
$$

The position at any time $t$ is simply the sum of the two separate
answers:

$$
x = v_0 \cos\theta \ t \qquad y = v_0 \sin\theta \ t - \frac{1}{2}gt^2
$$

Eliminating $t$ between those two equations gives the shape of the
path:

$$
y = x \tan\theta - \frac{g x^2}{2 v_0^2 \cos^2\theta}
$$

That is the equation of a parabola with a vertical axis. Galileo
showed that a projectile in a vacuum traces a parabola, and he also
showed that the path is straight in the special case where the object
is thrown directly upward or directly downward.

## How do you calculate a soccer kick's trajectory?

Now some numbers. A soccer player kicks a stationary ball with a speed
of 20 m/s at an angle of 40 degrees above the horizontal, and we take
$g = 9.81$ m/s².

**Step one, resolve the launch speed into its two components.**

$$
v_{0x} = v_0 \cos\theta = 20 \times \cos 40^\circ = 15.3 \text{ m/s}
$$

$$
v_{0y} = v_0 \sin\theta = 20 \times \sin 40^\circ = 12.9 \text{ m/s}
$$

**Step two, find the time to the top.** The ball stops rising when its
vertical velocity reaches zero.

$$
0 = 12.9 - 9.81\,t \quad\Rightarrow\quad t = \frac{12.9}{9.81} = 1.31 \text{ s}
$$

**Step three, find the maximum height.** That comes from
$h = v_{0y}^2 / (2g)$, keeping one more digit of the speed:

$$
h = \frac{(12.86 \text{ m/s})^2}{2 \times 9.81 \text{ m/s}^2} = \frac{165.4 \text{ m}^2/\text{s}^2}{19.62 \text{ m/s}^2} = 8.4 \text{ m}
$$

**Step four, find the time of flight.** The ball leaves the ground going
up at 12.9 m/s and comes back down at exactly 12.9 m/s. It takes as long
to fall as it did to rise, so the whole flight lasts twice the time to
the top:

$$
T = 2 \times 1.31 = 2.62 \text{ s}
$$

**Step five, find the range.** The horizontal speed never changes, so
the range is just horizontal speed times time:

$$
R = v_{0x} \times T = 15.3 \text{ m/s} \times 2.62 \text{ s} = 40.1 \text{ m}
$$

The closed-form expression gives the same answer, apart from the
rounding:

$$
R = \frac{v_0^2 \sin 2\theta}{g} = \frac{(20 \text{ m/s})^2 \times \sin 80^\circ}{9.81 \text{ m/s}^2} = 40.2 \text{ m}
$$

## Why is 45 degrees the best angle?

The range formula contains $\sin 2\theta$, and a sine is at its
largest when its argument is 90 degrees. The range is greatest when
$2\theta = 90^\circ$, which means $\theta = 45^\circ$.

The maximum range is then a particularly clean formula:

$$
R_{\text{max}} = \frac{v_0^2}{g}
$$

For our 20 m/s kick that is:

$$
R_{\text{max}} = \frac{(20 \text{ m/s})^2}{9.81 \text{ m/s}^2} = 40.8 \text{ m}
$$

Notice what is missing from every one of these equations: the mass of
the ball. The range and the maximum height do not depend on mass at all,
so a baseball and a ping-pong ball thrown with the same speed and angle
would follow the same parabola, if the air did not get in the way.

## What does the model leave out?

Two real effects break the parabola, and both are worth knowing
about.

**The first is that $g$ is not quite constant.** Gravity weakens with
altitude, following $g(y) = g_0 / (1 + y/R)^2$, where $R$ is the
radius of the Earth. With that correction the true path is not a
parabola but a very slightly elliptical arc, and it is a parabola only
over the short distances that a human can throw.

**The second is air resistance.** Drag is not a simple force: at low
speeds it grows in proportion to the speed, which is Stokes drag, and at
high speeds it grows in proportion to the square of the speed, which is
Newton drag. The transition between the two depends on the Reynolds
number, which combines the speed, the size of the object, the density of
the medium and its viscosity. For a projectile in air, the drag force is
almost always quadratic in the speed, so a ball that leaves your foot
twice as fast meets about four times the drag. A real ball lands well short of its
parabola, and it comes down more steeply than it went up.

## What is the speed at any moment?

The two components are separate, and the speed is the two of them
put back together:

$$
v = \sqrt{v_x^2 + v_y^2}
$$

This is the same kick, 2.0 s after the ball leaves the foot.

*Step one, find the question:* the speed of the ball at that moment, in
meters per second.

*Step two, the givens:* $v_x = 15.3$ m/s, $v_y = 12.9 - 9.81 \times 2.0$
m/s, and $g = 9.81$ m/s².

*Step three, the equation:* $v = \sqrt{v_x^2 + v_y^2}$.

*Step four, the arithmetic:* $v_y = -6.72$ m/s, so
$v = \sqrt{15.3^2 + 6.72^2} = 16.7$ m/s.

*Step five, the check:* the ball is about 6 m above the ground at that
moment, so it has to be slower than the 20 m/s it left with, and 16.7
is.

## What mistake do people make with the two motions?

The launch speed is not the horizontal speed, and treating it as one
gives a range the ball never reaches. The vertical speed passes
through zero at the top and turns negative on the way down, while the
horizontal speed never changes at all. A ball at the top of its arc
is still moving sideways at the full 15.3 m/s.

## Your turn

**A ball is rolled off a 1.0 m high table at 12 m/s horizontally.
How long does it take to reach the ground?** It is a horizontal launch,
so the time comes from the vertical motion alone:
$t = \sqrt{2h/g} = \sqrt{2 \times 1.0 / 9.81} = 0.45$ s.

**A ball rolls off a 1.0 m high table at 12 m/s and takes 0.45 s to
land. How far from the foot of the table does it land?** The horizontal
speed is constant at 12 m/s, so $x = 12 \times 0.45 = 5.4$ m.

**A ball is kicked at 60 degrees and another at 30 degrees, with the
same speed. Which one goes further?** The same distance, because
$\sin 120^\circ = \sin 60^\circ$.

**Why does the mass of the ball not appear in the range formula?**
Because gravity accelerates every object at the same rate, so the
mass cancels out of every equation of motion.

**A ball is thrown straight up at 20 m/s. How high does it go?**
$h = v^2/(2g) = 400/19.62 = 20.4$ m.

## What to take away

The motion of a projectile is two simple motions run at the same time,
and because they are independent they can be solved separately and then
added together. That gives a parabola, a range that depends only on the
launch speed and angle, and a maximum range at 45 degrees, with mass
playing no part at all. The real path differs from the ideal one
because gravity weakens with height and because the air pushes back.
