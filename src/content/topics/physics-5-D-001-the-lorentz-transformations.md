---
title: "The Lorentz Transformations"
level: 5
subject: physics
unit: "D"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Two postulates, one transformation, and a geometry in which time and space cannot be separated."
---
Everything you have measured about space and time so far was measured at
speeds utterly negligible compared with the speed of light. And for those
speeds, Galilean mechanics works perfectly: time passes the same for
everyone, and velocities add.

And at high speeds that whole framework breaks. And it does not break by a
little. And the reason it breaks is one experimental fact, measured by
Michelson and Morley in 1887 and confirmed many times since: the speed of
light is the same for every observer, whatever they are doing.

And taking that fact seriously, rather than treating it as a property of
some hypothetical aether, is what Einstein did in 1905. And it forces
time and space themselves to change shape.

## The two postulates

And the whole theory rests on two statements.

And the first is the principle of relativity: **the laws of physics are the
same in every inertial reference frame.** And an inertial frame is one in
which no net force acts, so a space station coasting in deep space and a
train running at constant speed on a level track are both inertial, and
the laws of physics must be identical in both.

And the second is the constancy of the speed of light: **the speed of light
in vacuum has the same value for all inertial observers, regardless of the
motion of the source or the observer.**

And the second postulate is the expensive one. And it does not follow from
the first. And Maxwell's electromagnetism, presented in 1864, predicted a
constant speed of light in vacuum, and that prediction did not obey
Galilean relativity, and the resulting tension is what a hundred years of
experiments resolved in favor of Einstein.

## From Galilean to Lorentz

And Galilean transformations relate the coordinates of an event in one
frame to its coordinates in another moving at velocity $v$:

$$
t' = t, \qquad x' = x - vt
$$

And these preserve the Galilean principle of simultaneity, and they make
time an absolute backdrop.

And the Lorentz transformations are the alternative. And for a frame $F'$
moving at velocity $v$ along the $x$ axis of a frame $F$, with the origins
coincident at $t = 0$:

$$
x' = \gamma(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right)
$$

And the quantity $\gamma$ is the Lorentz factor:

$$
\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}
$$

And the geometry is different too. And in Lorentzian geometry the distance
between two events, the interval, includes the time coordinate with a minus
sign:

$$
c^2\Delta\tau^2 = c^2\Delta t^2 - \Delta x^2 - \Delta y^2 - \Delta z^2
$$

And that interval has the same value for every observer regardless of
relative velocity. And this is not a small correction. And the time
coordinate is mixed into the space coordinate and vice versa, in both
transformations.

### Where it came from

And Lorentz did not get these from Einstein. And in the 1890s he developed
the transformations as mathematical aids for his ether-based
electrodynamics, using them from 1892 to 1904. And the idea of a
contraction of moving bodies was put forward independently by George
FitzGerald in 1889 and by Lorentz in 1892, to rescue the aether from the
Michelson-Morley null result. And Joseph Larmor was the first to state
explicitly, in 1897, that the scale of time is enlarged.

And in 1905 Henri Poincaré recognized the transformations as a group and
named it after Lorentz. And in that same year Einstein published
"On the Electrodynamics of Moving Bodies", deriving the transformations
from the two postulates and abandoning the aether as unnecessary.

## Time dilation

And the direct consequence for a moving clock is this: a clock at rest in a
frame, ticked by a light pulse bouncing between two mirrors separated by
$L$, ticks with a period $\Delta t = 2L/c$. And to an observer watching
that clock move at speed $v$, the light path is a longer diagonal, of
length $2D$ where

$$
D^2 = L^2 + \left(\frac{v\Delta t'}{2}\right)^2
$$

And solving gives

$$
\Delta t' = \gamma \Delta t
$$

And every clock of a given period at rest ticks with that same period when
observed from the moving frame, whether it is mechanical, electronic or
optical.

And the numbers are dramatic. And the laboratory lifetime of the muon is
2.197 μs, and a cosmic-ray muon traveling at 98% of the speed of light
lives about five times longer, which is exactly what
$\gamma = 1/\sqrt{1-0.98^2} \approx 5.03$ predicts. And Rossi and Hall
compared the muon population at the top of a mountain with that at sea
level in 1941 and found it.

And the effect at ordinary speeds is tiny but real. And after six months
aboard the International Space Station, orbiting at about 7700 m/s, an
astronaut ages about 5 milliseconds less than a person on the ground. And
in 2010, time dilation was observed at speeds below 10 m/s using optical
atomic clocks connected by 75 m of optical fiber.

And it matters practically. And the navigation satellites in the GPS
constellation must correct for both the motion of the satellite and the
weaker gravity at altitude, or they would drift by kilometers.

## Length contraction and relativity of simultaneity

And an object moving at speed $v$ has its length measured along the
direction of motion shortened by the factor $1/\gamma$:

$$
L = \frac{L_0}{\gamma}
$$

And it is only measured along the direction of travel, and at everyday
speeds it is negligible.

And the strangest of the three effects is the relativity of simultaneity.
And events that appear simultaneous to one observer may not be
simultaneous to an observer in motion. And the $vx/c^2$ term in the
transformation of time is exactly the statement that simultaneity is
frame-dependent.

And there is a reciprocity to all of this that trips people up. And each of
two observers in relative motion measures the other's clock as running
slow. And this is not a contradiction, because it is the same situation as
two people seeing each other as smaller: perspective handles it. And it is
also the resolution of the twin paradox, because the traveler changes
inertial frames while the one at home does not.

## The velocity transformation

And the last piece of the puzzle follows directly. And if a particle
travels at speed $u$ in frame $F$, then in frame $F'$ its speed is

$$
u' = \frac{u - v}{1 - uv/c^2}
$$

And this is why the speed of light cannot be made to exceed $c$. And put
$u = c$ in the numerator and denominator and you get $u' = c$, for any $v$
below $c$. And velocities do not simply add any more.

## Your turn

**What is the Lorentz factor at 0.6c, and what does it do to a time interval measured in the moving frame?** $\gamma = 1/\sqrt{1-0.36} = 1/0.8 = 1.25$. And that one factor is what the time dilation and the length contraction are built from: a second on the moving clock is 1.25 s in the stationary frame, and the moving length is measured as 0.8 of its proper length.

**How much longer does a muon live at 0.99c than at rest?** $\gamma = 1/\sqrt{1-0.9801} = 7.09$, so about seven times longer.

**Why is length contraction not observed when you look at a moving train?** Because light takes time to arrive, and the visible appearance combines contraction with light travel time, and the result does not look contracted.

**Two events are simultaneous in frame $F$. Are they simultaneous in $F'$?** Not in general. The $vx/c^2$ term means that if the events are at different positions, the second frame assigns them different times.

**What happens to the Lorentz factor as $v$ approaches $c$?** It diverges to infinity, which is why no massive object can reach the speed of light.

## What to take away

Special relativity follows from two postulates: the laws of physics are the
same in every inertial frame, and the speed of light is the same for every
observer. The Lorentz transformations replace the Galilean ones and mix
space with time. And the consequences, time dilation, length contraction
and the relativity of simultaneity, have all been confirmed by experiment
and are used every day in the satellites that tell you where you are.