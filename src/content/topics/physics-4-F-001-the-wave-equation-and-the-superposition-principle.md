---
title: "The Wave Equation and the Superposition Principle"
level: 4
subject: physics
unit: "F"
order: 1
status: "available"
video: null
duration: null
cover: "A wave carries energy across a medium and leaves the medium where it found it. And because waves add rather than collide, almost everything follows from one rule."
---
Drop a stone in a pond and the ripple spreads outward in a circle. And
it spreads at a speed you can time with a stopwatch. And if you could
see the water itself moving, you would find that the water is not
traveling outward at all. It is going up and down.

That distinction is the whole subject. A wave carries energy and
information across a medium, and the medium itself goes nowhere.

## What a wave is

**A wave is a disturbance that propagates through a medium, carrying
energy with it but not carrying the medium with it.**

And the most important mathematical fact about waves is that they are
described by an equation, not by a picture.

**The wave equation for a string or for sound in one dimension is:**


$$
\frac{\partial^2 u}{\partial t^2} = v^2 \frac{\partial^2 u}{\partial x^2}
$$


where $u$ is the displacement of the medium, $x$ is position, $t$ is
time, and $v$ is the wave speed. And in three dimensions it generalizes
to:


$$
\frac{\partial^2 u}{\partial t^2} = v^2 \nabla^2 u
$$


**And the general solution of that equation is a function traveling at
speed $v$ in some direction**, which can be written as:


$$
u(x,t) = A \sin(kx - \omega t + \phi)
$$


And every quantity in that expression has a name and a meaning.

- $A$ is the amplitude, the maximum displacement.
- $k$ is the wave number, and it is $2\pi/\lambda$.
- $\omega$ is the angular frequency, and it is $2\pi f$.
- $\phi$ is the phase, which fixes where in the cycle the wave starts.

And the wave speed is not independent. It is fixed by the medium and by
the frequency and wavelength together:


$$
v = f\lambda = \frac{\omega}{k}
$$


**And that equation is the wave equation made concrete.** And it is
worth being clear that it is not a general truth about waves. **Light
in a vacuum has a speed of $2.998 \times 10^8$ m/s and a frequency
that is set by the source, and the wavelength follows.** Sound in air
at 20 °C travels at 343 m/s, and it travels at 1481 m/s in water and
5120 m/s in iron, because the speed depends on how easily the medium
can be compressed.

## Superposition

And here is the property that makes waves worth a lifetime of study.

**The superposition principle states that, for all linear systems, the
net response caused by two or more stimuli is the sum of the responses
that would have been caused by each stimulus individually.**

So if input A produces response X, and input B produces response Y,
then input (A + B) produces response (X + Y). And the mathematical
form of it is additivity and homogeneity:


$$
F(x_1 + x_2) = F(x_1) + F(x_2) \qquad\quad F(ax) = aF(x)
$$


And that is the definition of a linear system, and the wave equation
is linear, so superposition applies to it without qualification.

**And here is what that means in practice.** And two waves crossing
each other pass straight through. They do not bounce off each other.
They do not merge and stay merged. Each goes on its way exactly as if
the other had not been there. And where they overlap, the displacement
is simply the sum of the two displacements at that point and that
instant.

**And when two waves of the same frequency travel in the same
direction, their sum is another wave of that frequency**, with an
amplitude and a phase that depend on the two original waves. And for
two waves of equal amplitude $A$ and phase difference $\delta$, the
resulting amplitude is:


$$
A_{result} = \sqrt{A^2 + A^2 + 2A^2 \cos\delta}
$$


And at $\delta = 0$ that gives $2A$, complete constructive
interference, and at $\delta = 180$ degrees it gives zero, complete
destructive interference.

**And the general superposition result is the single most useful tool
in wave physics**, and it is the reason you can build a radio by
adding waves, and the reason a sound engineer mixes tracks, and the
reason a physicist can work out what happens in a complicated
acoustical room by treating it as a sum of many simple reflections.

## Standing waves and resonance

And the special case where two waves of equal frequency and amplitude
travel in opposite directions is worth its own treatment, because it
produces something entirely new.

**When two identical waves travel in opposite directions, they
superpose to form a standing wave, in which the displacement varies
with position but not with time at each point.**

And the nodes, where the displacement is always zero, and the
antinodes, where the displacement is largest, stay put. And the
distance between adjacent nodes is half a wavelength:


$$
d_{nodes} = \frac{\lambda}{2}
$$


And this is what happens in an organ pipe, in a violin string, in the
air column of a clarinet, and in the resonances of a concert hall.

**And a string fixed at both ends can only oscillate in whole-number
half-wavelengths**, and that gives the fundamental and the harmonics:


$$
\lambda_n = \frac{2L}{n} \qquad n = 1, 2, 3, \ldots
$$


And the frequencies of the allowed modes are therefore:


$$
f_n = \frac{n}{2L}\sqrt{\frac{T}{\mu}}
$$


where $T$ is the tension in the string and $\mu$ is its mass per unit
length.

**And a worked example.** And a guitar string of length 0.64 m has a
mass per unit length of 0.0060 kg/m and is under a tension of 60 N.
And the wave speed on it is:


$$
v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{60 \text{ N}}{0.0060 \text{ kg/m}}} = \sqrt{10000} = 100 \text{ m/s}
$$


And the fundamental frequency is:


$$
f_1 = \frac{v}{2L} = \frac{100 \text{ m/s}}{2 \times 0.64 \text{ m}} = 78.1 \text{ Hz}
$$


**And 78 Hz is the low E of a guitar.** And that is a good check: the
formula works.

And that is also the basis of resonance. **And when the driving
frequency matches one of the allowed frequencies, the string builds up
a large amplitude, because energy is fed in at exactly the rate it is
lost.** And that is why a violin sounds different from a piano, and why
a wine glass shatters when a singer hits the right note, and why you
have to tune an instrument before you play it.

## Your turn

**A: a sound wave has a frequency of 440 Hz and travels at 343 m/s in
air. What is its wavelength?** $\lambda = v/f = 343/440 = 0.78$ m.

**A: what is the frequency of the second harmonic of a 0.64 m guitar
string?** It is twice the fundamental, so 156 Hz.

**A: two waves of the same amplitude superpose with a phase
difference of 90 degrees. What is the resulting amplitude?**
$\sqrt{A^2 + A^2 + 2A^2 \cos 90^\circ} = A\sqrt{2}$.

**A: why does a sound wave slow down in cold air?** The speed of sound
in a gas depends on the square root of the absolute temperature, and
cold air is denser and its molecules move more slowly, so the wave
travels more slowly.

**A: a wave passes through a string and comes out the other side
unchanged. Does the string move sideways as the wave passes?** No.
The string moves up and down, perpendicular to the direction the wave
travels. The energy travels along the string, and the material stays
roughly in place.

## What to take away

A wave is a disturbance that carries energy without carrying the
medium, and it is described by the wave equation, whose solutions are
sinusoids whose speed is $v = f\lambda$. And because the wave equation
is linear, waves obey the superposition principle and pass through
each other unchanged, adding where they overlap. And the special case
of two counterpropagating waves gives a standing wave, whose allowed
frequencies are what make a string, an organ pipe and a concert hall
resonate.
