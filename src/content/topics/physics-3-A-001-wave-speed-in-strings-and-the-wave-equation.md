---
title: "Wave Speed in Strings: Where the Wave Equation Comes From"
level: 3
subject: physics
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A wave on a string moves at the square root of tension over mass per meter, and you can derive that from scratch."
---
How do a stretched guitar string and a plank of steel carry a wave? They do so in exactly the same way: a disturbance travels along the material, and the material itself barely moves.

The speed of that disturbance is not a property of the material alone.
It is a competition between the thing pulling the material back toward
its rest position and the amount of material there is to pull.

This lesson is about that competition, and about the wave equation it
produces.

## What does the wave speed relation leave out?

**The speed of a wave is tied to its frequency and wavelength by the
wave speed relation: $v = f\lambda$.** Many people call that the wave
equation too. Physicists keep the name for the equation you will meet
further down this page.

**That relation is a statement about space and time, not about
strings.** The frequency belongs to the source, the speed belongs to the
medium, and the wavelength is whatever the two of them make it. Changing
the frequency of the source changes the wavelength and leaves the speed
alone.

**The deeper question is: why does a medium have a speed at all?**
For sound in air, the answer is that the air has a stiffness and a
density, and the speed is set by the ratio. **The speed of an acoustic
wave is the square root of the adiabatic bulk modulus divided by the
density of the medium: $v = \sqrt{B/\rho_0}$, where $B$ is the bulk
modulus and $\rho_0$ is the ambient density.**

**The same logic runs for a string, with one substitution. There the
restoring force comes from the tension rather than from a pressure
resistance to compression.** **The speed of a transverse wave traveling
along a vibrating string is the square root of the tension of the string
divided by its linear mass density: $v = \sqrt{T/\mu}$, where $\mu$ is
the mass per unit length of the string.**

## Where do the two wave-speed formulas come from?

**The reason both have a square root is the same, and it is worth
seeing rather than being told.**

**Picture a small piece of the string, of length $\Delta x$, while a
wave passes through it.** The tension pulls on both of its ends. At each
end the sideways part of that pull is $T\sin\theta$, and for small
angles it is $T$ times the slope of the string at that end,
$T\,\partial y/\partial x$. The two ends pull in opposite directions, so
if the slope is the same at both ends the two pulls cancel. **What is
left is the tension times the change in slope along the piece, so the
restoring force is proportional to how sharply the string is curved.**

**The equation of motion for the element is a balance between the
restoring force and the inertia of the mass being moved:**

$$
\mu\,\Delta x\,\frac{\partial^2 y}{\partial t^2} = T\,\frac{\partial^2 y}{\partial x^2}\,\Delta x
$$

**Divide both sides by $\mu\,\Delta x$ and you have the wave equation:**

$$
\frac{\partial^2 y}{\partial t^2} = \frac{T}{\mu}\frac{\partial^2 y}{\partial x^2}
$$

**Then, for a wave of the form $y = A\sin(kx - \omega t)$, the
coefficient in front of the spatial derivative is $v^2$.** 
$v^2 = T/\mu$ and therefore $v = \sqrt{T/\mu}$.

**Notice what fell out on the way.** The restoring force grew with the
tension, and the mass being moved grew with the amount of material. The
speed is the square root of the ratio of the two, and nothing else in
the physics entered.

## How do you calculate wave speed in a string?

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
v = \sqrt{\frac{60}{6.0 \times 10^{-4}}} = \sqrt{100{,}000} = 316\ \text{m/s}
$$

**Check it.** That is a little slower than the speed of sound in air (343
m/s) and a great deal slower than sound in steel (more than 5,000 m/s),
which is exactly what you would expect from a thin, stretched, low-mass
string compared with a solid block of metal.

**The same string at twice the tension carries a wave $\sqrt{2}$ times
faster, about 447 m/s.** That is how a tuning peg works: a little more
tension makes the wave faster, and the note rises.

## What does the formula predict?

**The ratio structure of the formula makes two predictions that are
easy to check.**

**Turn up the tension and the wave speeds up.** Four times the tension
gives twice the speed. **This is exactly what a piano tuner and a
guitarist exploit:** the same string, at the same length and the same
mass, plays a higher note when it is tighter.

**Make the string heavier and the wave slows down.** **A guitar's low E
string is about 0.046 inches across and its high E string is about 0.010
inches across, so a meter of the low string has about seventeen times
the mass.** The two strings are the same length and are stretched to
nearly the same tension, so the low string's wave travels about
$\sqrt{17} \approx 4$ times more slowly. That is why the two E strings
sound two octaves apart, a factor of four in frequency.

**The same two knobs set the pitch directly.** For a string fixed
at both ends, the fundamental has half a wavelength along the string, so
$\lambda = 2L$ and:

$$
f_1 = \frac{v}{2L} = \frac{1}{2L}\sqrt{\frac{T}{\mu}}
$$

**This one equation is the whole design brief for every string
instrument ever built.** Length, tension and mass per unit length are
the three things a maker chooses.

## What is the other kind of wave speed?

**It is worth putting the two media side by side, because the
structure is identical.**

**For sound in air at 20 °C the speed is 343 m/s, and the same sound
travels at 1,481 m/s in fresh water and about 5,120 m/s in iron.** In a
very stiff material such as diamond it reaches 12,000 m/s.

**The reason water carries sound so much faster than air is that
water is far harder to compress.** The bulk modulus of air is about
$1.4 \times 10^5$ Pa and its density is about 1.2 kg/m³, so
$v = \sqrt{B/\rho_0} = \sqrt{1.4 \times 10^5 / 1.2} \approx 340$ m/s.
For water the bulk modulus is $2.2 \times 10^9$ Pa and the density is
1,000 kg/m³, so $v = \sqrt{2.2 \times 10^6} \approx 1{,}480$ m/s.

**Water is about 16,000 times harder to compress than air and about 800
times denser, and the square root of that ratio is the factor of a
little over four between the two speeds.** A whale's call crosses a hundred
kilometers of ocean in about a minute, where the same sound in air would
need almost five.

## Your turn

**A string has a tension of 40 N and a linear density of $1.0 \times
10^{-4}$ kg/m. What is the wave speed?** $\sqrt{40/(1.0\times10^{-4})} =
\sqrt{400{,}000} \approx 632$ m/s.

**You double the tension of a string. By what factor does its wave
speed change?** By $\sqrt{2} \approx 1.41$.

**One rope is twice as heavy per meter as another, and both are
stretched to the same tension. Which carries the faster wave?** The
lighter one, by a factor of $\sqrt{2}$.

**Why does sound travel faster in water than in air?** Because water
is far stiffer, so its bulk modulus is enormously larger, and the speed
goes as $\sqrt{B/\rho_0}$.

**A string 0.65 m long has a wave speed of 320 m/s. What is its
fundamental frequency?** $f_1 = v/2L = 320/1.3 \approx 246$ Hz, which is
the B just below middle C.

## What to take away

The speed of a wave on a string is $v = \sqrt{T/\mu}$, and the speed of
sound in a fluid is $v = \sqrt{B/\rho_0}$. Both fall out of the same
balance: a restoring force that grows with how sharply the material is
bent or squeezed, against the inertia of the material being moved. Once
you have the speed, $v = f\lambda$ gives you the frequency, which is the
number a maker of an instrument actually controls.
