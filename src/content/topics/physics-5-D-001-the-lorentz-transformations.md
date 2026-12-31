---
title: "The Lorentz Transformations"
level: 5
subject: physics
unit: "H"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Two postulates, one transformation, and a geometry in which time and space cannot be separated."
---
What are the Lorentz transformations? They are the rules that turn one
observer's distances and times into those of another observer who is
moving past. At everyday speeds, which are tiny compared with the speed
of light, a much simpler set of rules works very well: time passes the
same for everyone, and velocities add.

At high speeds that whole framework breaks. It does not break by a
little. The reason it breaks is one experimental fact, measured by
Michelson and Morley in 1887 and confirmed many times since: the speed of
light is the same for every observer, whatever they are doing.

Taking that fact seriously, rather than treating it as a property of
some hypothetical aether, is what Einstein did in 1905. It forces
time and space themselves to change shape.

## What are the two postulates?

The whole theory rests on two statements.

The first is the principle of relativity: **the laws of physics are the
same in every inertial reference frame.** An inertial frame is one that
is not accelerating, so a spacecraft coasting in deep space and a train
running at constant speed on a straight, level track are both inertial,
and the laws of physics must be identical in both.

The second is the constancy of the speed of light: **the speed of light
in vacuum has the same value for all inertial observers, regardless of the
motion of the source or the observer.**

The second postulate is the expensive one. It does not follow from the
first. Maxwell's electromagnetism, presented in 1864, predicted one
fixed speed for light in a vacuum. That prediction did not fit Galilean
relativity, and a century of experiments settled the conflict in favor
of Einstein.

## How do Galilean transformations become Lorentz transformations?

Galilean transformations relate the coordinates of an event in one
frame to its coordinates in another moving at velocity $v$:

$$
t' = t, \qquad x' = x - vt
$$

These preserve the Galilean principle of simultaneity, and they make
time an absolute backdrop.

The Lorentz transformations are the alternative. For a frame $F'$
moving at velocity $v$ along the $x$ axis of a frame $F$, with the origins
coincident at $t = 0$:

$$
x' = \gamma(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right)
$$

The quantity $\gamma$ is the Lorentz factor:

$$
\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}
$$

The geometry is different too. In Lorentzian geometry the distance
between two events, the interval, gives time and space opposite signs:

$$
c^2\Delta\tau^2 = c^2\Delta t^2 - \Delta x^2 - \Delta y^2 - \Delta z^2
$$

That interval has the same value for every observer, whatever their
relative velocity. Each transformation mixes time into space and space
into time, and this combination is what stays the same.

### Where did the Lorentz transformations come from?

Lorentz did not get these from Einstein. In the 1890s he developed the
transformations as mathematical aids for his aether-based
electrodynamics, using them from 1892 to 1904. The idea of a contraction
of moving bodies was put forward independently by George FitzGerald in
1889 and by Lorentz in 1892, to rescue the aether from the
Michelson-Morley null result. Joseph Larmor was the first to state
explicitly, in 1897, that the scale of time is enlarged.

In 1905 Henri Poincaré recognized the transformations as a group and
named it after Lorentz. In that same year Einstein published
"On the Electrodynamics of Moving Bodies", deriving the transformations
from the two postulates and abandoning the aether as unnecessary.

## What is time dilation?

The direct consequence for a moving clock is this: a clock at rest in a
frame, ticked by a light pulse bouncing between two mirrors separated by
$L$, ticks with a period $\Delta t = 2L/c$. To an observer watching
that clock move at speed $v$, the light path is a longer diagonal, of
length $2D$ where

$$
D^2 = L^2 + \left(\frac{v\Delta t'}{2}\right)^2
$$

Solving gives

$$
\Delta t' = \gamma \Delta t
$$

Every clock behaves the same way, whether it is mechanical, electronic
or biological. Whatever makes it tick, an observer who sees it moving
finds its period stretched by the same factor $\gamma$.

The numbers are dramatic. The laboratory lifetime of the muon is 2.197
μs, and a cosmic-ray muon traveling at 98% of the speed of light lives
about five times longer, which is exactly what
$\gamma = 1/\sqrt{1-0.98^2} \approx 5.03$ predicts. In 1941 Rossi and
Hall compared the number of muons high in the Colorado mountains with
the number lower down, and found that far more of them survived the trip
than their short lifetime should allow.

The effect at ordinary speeds is tiny but real. After six months aboard
the International Space Station, orbiting at about 7700 m/s, an
astronaut ages about 5 milliseconds less than a person on the ground. In
2010, time dilation was observed at speeds below 10 m/s using optical
atomic clocks connected by 75 m of optical fiber.

It matters practically. The clocks on the navigation satellites in the
GPS constellation must be corrected both for the motion of the
satellites and for the weaker gravity at their altitude. Without that,
the positions they give would drift by about ten kilometers a day.

## What are length contraction and the relativity of simultaneity?

An object moving at speed $v$ has its length measured along the
direction of motion shortened by the factor $1/\gamma$:

$$
L = \frac{L_0}{\gamma}
$$

It is only measured along the direction of travel, and at everyday
speeds it is negligible.

The strangest of the three effects is the relativity of simultaneity.
Events that appear simultaneous to one observer may not be
simultaneous to an observer in motion. The $vx/c^2$ term in the
transformation of time is exactly the statement that simultaneity is
frame-dependent.

There is a reciprocity to all of this that trips people up. Each of two
observers in relative motion measures the other's clock as running slow.
This is not a contradiction, any more than two people standing far apart
each seeing the other as smaller. The twin paradox is a different case.
The traveling twin has to turn around, and so changes inertial frames,
while the twin at home does not. Their situations are not the same, and
the traveler really does come back younger.

## How do velocities transform between reference frames?

The last piece of the puzzle follows directly. If a particle
travels at speed $u$ in frame $F$, then in frame $F'$ its speed is

$$
u' = \frac{u - v}{1 - uv/c^2}
$$

This is why nothing you do can make light go faster than $c$. Put
$u = c$ in the numerator and denominator and you get $u' = c$, for any
$v$ below $c$. Velocities do not simply add anymore.

## Your turn

**What is the Lorentz factor at 0.6c, and what does it do to a time interval measured in the moving frame?** $\gamma = 1/\sqrt{1-0.36} = 1/0.8 = 1.25$. That one factor is what the time dilation and the length contraction are built from: a second on the moving clock is 1.25 s in the stationary frame, and the moving length is measured as 0.8 of its proper length.

**How much longer does a muon live at 0.99c than at rest?** $\gamma = 1/\sqrt{1-0.9801} = 7.09$, so about seven times longer.

**Why is length contraction not noticed when a fast train goes past?**
Because the train is far too slow. At 100 m/s, a 200 m train is
shortened by about 11 picometers, which is less than the width of an
atom.

**Two events are simultaneous in frame $F$. Are they simultaneous in $F'$?** Not in general. The $vx/c^2$ term means that if the events are at different positions, the second frame assigns them different times.

**What happens to the Lorentz factor as $v$ approaches $c$?** It diverges to infinity, which is why no massive object can reach the speed of light.

## What to take away

Special relativity follows from two postulates: the laws of physics are
the same in every inertial frame, and the speed of light is the same for
every observer. The Lorentz transformations replace the Galilean ones
and mix space with time. The consequences are time dilation, length
contraction and the relativity of simultaneity, and the satellites that
tell you where you are have to allow for them every day.
