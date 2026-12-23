---
title: "The Wave Equation and the Superposition Principle"
level: 4
subject: physics
unit: "F"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A wave carries energy across a medium and leaves the medium where it found it. Because waves add rather than collide, much follows from one rule."
---
How does a ripple spread through a pond? Drop a stone in a pond and the
ripple spreads outward in a circle. It spreads at a speed you can time
with a stopwatch. If you could see the water itself moving, you would
find that the water is not traveling outward at all. It is bobbing up
and down on the spot.

That distinction is the whole subject. A wave carries energy and
information across a medium, and the medium itself goes nowhere.

## What is a wave?

**A wave is a disturbance that propagates through a medium, carrying
energy with it but not carrying the medium with it.**

The most important mathematical fact about waves is that they are
described by an equation, not by a picture.

**The wave equation for a string or for sound in one dimension is:**

$$
\frac{\partial^2 u}{\partial t^2} = v^2 \frac{\partial^2 u}{\partial x^2}
$$

where $u$ is the displacement of the medium, $x$ is position, $t$ is
time, and $v$ is the wave speed. In three dimensions it generalizes
to:

$$
\frac{\partial^2 u}{\partial t^2} = v^2 \nabla^2 u
$$

**Any shape that moves along at speed $v$ without changing is a solution
of that equation, whichever way it travels.** The most useful one is the
sine wave:

$$
u(x,t) = A \sin(kx - \omega t + \phi)
$$

Every quantity in that expression has a name and a meaning.

- $A$ is the amplitude, the maximum displacement.
- $k$ is the wave number, and it is $2\pi/\lambda$.
- $\omega$ is the angular frequency, and it is $2\pi f$.
- $\phi$ is the phase, which fixes where in the cycle the wave starts.

The wave speed ties the frequency and the wavelength together:

$$
v = f\lambda = \frac{\omega}{k}
$$

**That relation holds for every wave that repeats.** The speed itself is
usually set by the medium. **Light in a vacuum has a speed of
$2.998 \times 10^8$ m/s and a frequency that is set by the source, and
the wavelength follows.** Sound in air at 20 °C travels at 343 m/s, and
it travels at 1481 m/s in water and 5120 m/s in iron, because the speed
depends on how stiff the medium is and how dense it is. For some waves,
such as those on deep water, the speed depends on the wavelength as
well.

## What is superposition?

**The superposition principle states that, for all linear systems, the
net response caused by two or more stimuli is the sum of the responses
that would have been caused by each stimulus individually.**

If input A produces response X, and input B produces response Y,
then input (A + B) produces response (X + Y). The mathematical
form of it is additivity and homogeneity:

$$
F(x_1 + x_2) = F(x_1) + F(x_2) \qquad\quad F(ax) = aF(x)
$$

That is the definition of a linear system, and the wave equation
is linear, so superposition applies to it without qualification.

**Here is what that means in practice.** Two waves crossing
each other pass straight through. They do not bounce off each other.
They do not merge and stay merged. Each goes on its way exactly as if
the other had not been there. Where they overlap, the displacement
is simply the sum of the two displacements at that point and that
instant.

**When two waves of the same frequency travel in the same
direction, their sum is another wave of that frequency**, with an
amplitude and a phase that depend on the two original waves. For
two waves of equal amplitude $A$ and phase difference $\delta$, the
resulting amplitude is:

$$
A_{\text{result}} = \sqrt{A^2 + A^2 + 2A^2 \cos\delta}
$$

At $\delta = 0$ that gives $2A$, complete constructive
interference, and at $\delta = 180$ degrees it gives zero, complete
destructive interference.

**The general superposition result is the single most useful tool
in wave physics.** It is the reason a radio station can put a voice onto a carrier wave, a sound engineer can mix tracks, and a physicist can work out what happens in a complicated room by treating the sound as a sum of many simple reflections.

## What are standing waves and resonance?

The special case where two waves of equal frequency and amplitude
travel in opposite directions is worth its own treatment, because it
produces something entirely new.

**When two identical waves travel in opposite directions, they superpose
to form a standing wave, a pattern that stays in place while every point
between the nodes moves up and down in time.**

The nodes, where the displacement is always zero, and the
antinodes, where the displacement is largest, stay put. The
distance between adjacent nodes is half a wavelength:

$$
d_{\text{nodes}} = \frac{\lambda}{2}
$$

This is what happens in an organ pipe, in a violin string, in the
air column of a clarinet, and in the resonances of a concert hall.

**A string fixed at both ends can only oscillate in whole-number
half-wavelengths**, and that gives the fundamental and the harmonics:

$$
\lambda_n = \frac{2L}{n} \qquad n = 1, 2, 3, \ldots
$$

The frequencies of the allowed modes are therefore:

$$
f_n = \frac{n}{2L}\sqrt{\frac{T}{\mu}}
$$

where $T$ is the tension in the string and $\mu$ is its mass per unit
length.

**A worked example.** A guitar string of length 0.64 m has a mass per
unit length of 0.0060 kg/m and is under a tension of 67 N. The wave
speed on it is:

$$
v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{67 \text{ N}}{0.0060 \text{ kg/m}}} = \sqrt{11{,}167} = 105.7 \text{ m/s}
$$

The fundamental frequency is:

$$
f_1 = \frac{v}{2L} = \frac{105.7 \text{ m/s}}{2 \times 0.64 \text{ m}} = 82.6 \text{ Hz}
$$

**The low E of a guitar is 82.4 Hz.** That is a good check: the formula
works.

That is also the basis of resonance. **When the driving frequency
matches one of the allowed frequencies, every push arrives in step with
the motion, so the movement keeps growing until the energy lost in each
cycle catches up with the energy fed in.** That is why a wine glass can
shatter when a singer holds the right note, and why the hollow body of a
guitar makes its strings so much louder.

## Your turn

**A sound wave has a frequency of 440 Hz and travels at 343 m/s in
air. What is its wavelength?** $\lambda = v/f = 343/440 = 0.78$ m.

**A guitar string has a fundamental of 82.6 Hz. What is the frequency of
its second harmonic?** It is twice the fundamental of 82.6 Hz, so 165
Hz.

**Two waves of the same amplitude superpose with a phase
difference of 90 degrees. What is the resulting amplitude?**
$\sqrt{A^2 + A^2 + 2A^2 \cos 90^\circ} = A\sqrt{2}$.

**Why does sound travel more slowly in cold air?** The speed of sound in
a gas depends on the square root of the absolute temperature. The
molecules in cold air move more slowly, so they pass the push along more
slowly.

**A wave passes along a string. Does the material of the string travel
along with it?** No. Each piece of string moves up and down,
perpendicular to the direction the wave travels. The energy travels
along the string, and the material stays roughly in place.

## What to take away

A wave is a disturbance that carries energy without carrying the medium,
and it is described by the wave equation, whose simplest solutions are
sine waves traveling at $v = f\lambda$. Because the wave equation is
linear, waves obey the superposition principle and pass through each
other unchanged, adding where they overlap. The special case of two
counterpropagating waves gives a standing wave, whose allowed
frequencies are what make a string, an organ pipe and a concert hall
resonate.
