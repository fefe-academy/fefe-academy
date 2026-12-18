---
title: "Wave Speed in Strings: Where the Wave Equation Comes From"
level: 3
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A wave on a string moves at the square root of tension over mass per meter, and you can derive that from scratch."
---
A stretched guitar string and a plank of steel carry a wave in exactly the
same way: a disturbance travels along the material, and the material
itself barely moves.

And the speed of that disturbance is not a property of the material alone.
It is a competition between the thing pulling the material back toward
its rest position and the amount of material there is to pull.

This lesson is about that competition, and about the wave equation it
produces.

## The wave equation again, and what it hides

**The wave equation relates the speed of a wave to its frequency and
wavelength: $v = f\lambda$.**

**And that equation is a statement about space and time, not about
strings.** The frequency belongs to the source, the wavelength belongs to
the medium, and the speed belongs to the medium alone. Changing the
frequency of the source changes the wavelength and nothing else.

**And the deeper question is: why does a medium have a speed at all?**
For sound in air, the answer is that the air has a stiffness and a
density, and the speed is set by the ratio. **The speed of an acoustic
wave is the square root of the adiabatic bulk modulus divided by the
density of the medium: $v = \sqrt{B/\rho_0}$, where $B$ is the bulk
modulus and $\rho_0$ is the ambient density.**

**And the same logic runs for a string, with one substitution. There the
restoring force comes from the tension rather than from a pressure
resistance to compression.** **The speed of a transverse wave traveling
along a vibrating string is directly proportional to the square root of
the tension of the string divided by the linear mass density: $v =
\sqrt{T/\mu}$, where $\mu$ is the mass per unit length of the string.**

## Where the two come from

**And the reason both have a square root is the same, and it is worth
seeing rather than being told.**

**Picture a small element of the medium, of length $\Delta x$, being
pushed sideways by a small angle $\theta$.** The force trying to pull it
back is the tension acting on its two ends, and the sideways component of
that force is $T\sin\theta \approx T\theta$. **And $\theta$ is the
slope of the disturbance, so the restoring force is proportional to how
steeply the medium is bent.**

**So the equation of motion for the element is a balance between the
restoring force and the inertia of the mass being moved:**


$$
\mu\,\Delta x\,\frac{\partial^2 y}{\partial t^2} = T\,\frac{\partial y}{\partial x}\,\Delta x
$$


**And that rearranges into the wave equation:**


$$
\frac{\partial^2 y}{\partial t^2} = \frac{T}{\mu}\frac{\partial^2 y}{\partial x^2}
$$


**And then, for a wave of the form $y = A\sin(kx - \omega t)$, the
coefficient in front of the spatial derivative is $v^2$.** So
$v^2 = T/\mu$ and therefore $v = \sqrt{T/\mu}$.

**And notice what fell out on the way.** The restoring force grew with
the slope, and the mass being moved grew with the amount of material.
The speed is the square root of the ratio, and nothing else in the
physics entered.

## Worked example

**A steel guitar string has a tension of 60 N and a mass per unit
length of $6.0 \times 10^{-4}$ kg/m. How fast does a wave travel along
it?**

**Step one, write down the numbers.** $T = 60$ N, $\mu = 6.0 \times
10^{-4}$ kg/m.

**Step two, the formula.**


$$
v = \sqrt{\frac{T}{\mu}}
$$


**Step three, substitute.**


$$
v = \sqrt{\frac{60}{6.0 \times 10^{-4}}} = \sqrt{100\,000} = 316\ \text{m/s}
$$


**And check it.** That is a bit slower than the speed of sound in air
(343 m/s) and a great deal slower than sound in steel (about 5,120 m/s),
which is exactly what you would expect from a thin, stretched, low-mass
string compared with a solid block of metal.

**And the same string at twice the tension gives $v = \sqrt{2}$ times
faster, about 447 m/s.** That is why turning a tuning peg tightens the
pitch rather than just changing the note by a semitone.

## What the formula predicts

**And the ratio structure of the formula makes two predictions that are
easy to check.**

**Turn up the tension and the wave speeds up.** Four times the tension
gives twice the speed. **And this is exactly what a piano tuner and a
guitarist exploit:** the same string, at the same length and the same
mass, plays a higher note when it is tighter.

**And make the string heavier and the wave slows down.** **A guitar's
low E string is 0.0117 inches across and its high E string is 0.053
inches across, so the low string has about seven times the mass per unit
length.** At the same tension, the low string's wave travels about
$\sqrt{7} \approx 2.6$ times more slowly. Combined with the much
greater length, that is why the same tension can produce notes an octave
and a half apart.

**And the same two knobs set the pitch directly.** For a string fixed
at both ends, the fundamental has half a wavelength along the string, so
$\lambda = 2L$ and:


$$
f_1 = \frac{v}{2L} = \frac{1}{2L}\sqrt{\frac{T}{\mu}}
$$


**And this one equation is the whole design brief for every string
instrument ever built.** Length, tension and mass per unit length are
the three things a maker chooses.

## The other kind of wave speed

**And it is worth putting the two media side by side, because the
structure is identical.**

**For sound in air at 20 °C the speed is 343 m/s, and the same sound
travels at 1,481 m/s in fresh water and about 5,120 m/s in iron.** In a
very stiff material such as diamond it reaches 12,000 m/s.

**And the reason water carries sound so much faster than air is that
water is far harder to compress.** The bulk modulus of air is about
$1.4 \times 10^5$ Pa and its density is about 1.2 kg/m³, so
$v = \sqrt{B/\rho_0} = \sqrt{1.4 \times 10^5 / 1.2} \approx 340$ m/s.
For water the bulk modulus is $2.2 \times 10^9$ Pa and the density is
1,000 kg/m³, so $v = \sqrt{2.2 \times 10^6} \approx 1,480$ m/s.

**And a whale that calls across a hundred kilometers of ocean is using
the fact that water is a thousand times stiffer than air and eight
hundred times denser.**

## Your turn

**A string has a tension of 40 N and a linear density of $1.0 \times
10^{-4}$ kg/m. What is the wave speed?** $\sqrt{40/1.0\times10^{-4}} =
\sqrt{400\,000} \approx 632$ m/s.

**You double the tension of a string. By what factor does its wave
speed change?** By $\sqrt{2} \approx 1.41$.

**A rope is twice as heavy per meter as another rope of the same
material and diameter, and both are stretched to the same tension. Which
carries the faster wave?** The lighter one, by a factor of $\sqrt{2}$.

**Why does sound travel faster in water than in air?** Because water
is far stiffer, so its bulk modulus is enormously larger, and the speed
goes as $\sqrt{B/\rho_0}$.

**A string 0.65 m long has a wave speed of 320 m/s. What is its
fundamental frequency?** $f_1 = v/2L = 320/1.3 \approx 246$ Hz, which
is close to middle C.

## What to take away

The speed of a wave on a string is $v = \sqrt{T/\mu}$, and the speed of
sound in a fluid is $v = \sqrt{B/\rho_0}$. Both fall out of the same
balance: a restoring force that grows with the slope of the disturbance,
against the inertia of the material being moved. And once you have the
speed, the wave equation gives you the frequency, which is the number a
maker of an instrument actually controls.
