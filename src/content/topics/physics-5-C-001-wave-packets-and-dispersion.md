---
title: "Wave Packets and Dispersion"
level: 5
subject: physics
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A pulse is a mixture of frequencies, and the mixture does not always travel at the speed of any one of its parts."
---
Why does nature almost never produce a single wave with a single frequency? That is an idealization: a pulse of sound, a flash of light, a click of a mouse and a burst of radio signal are all real signals, and all of them are made of many frequencies mixed together.

When you mix many frequencies, the mixture does not always travel at
the speed of one of its parts. That fact, which took a century and a
half to understand, is called dispersion, and it explains why a prism
splits light, why a rainbow forms, and why a pulse in an optical fiber
spreads out as it travels.

## What is a wave packet?

**A wave packet is a short burst of localized wave action that travels as
a unit, outlined by an envelope.**

A wave packet can be analyzed into, or synthesized from, a
potentially infinite set of component sinusoidal waves of different
wavenumbers, with phases and amplitudes arranged so that they interfere
constructively over a small region of space and destructively everywhere
else.

The stone thrown into a still pond makes the shape of this. The
expanding ring is the wave group, and inside it are individual crests
moving faster than the group as a whole.

There is a hard constraint here. Any signal of limited width in
time or space requires many frequency components clustered around a center
frequency, with a bandwidth inversely proportional to that width. A
single pure tone could not deliver a sharp pulse.

## What are the two speeds of a wave packet?

To describe a wave packet you need two velocities, not one.

The phase velocity is the speed of one crest:

$$
v_p = \frac{\omega}{k}
$$

The group velocity is the speed of the envelope, the packet as a whole:

$$
v_g = \frac{\partial \omega}{\partial k}
$$

The function $\omega(k)$ that relates angular frequency to angular
wavenumber is called the dispersion relation, and it is the whole story.
If $\omega$ is directly proportional to $k$, then $v_g = v_p$ exactly
and a wave of any shape travels undistorted. If $\omega = ak + b$ with
$b \neq 0$, the two velocities differ but the packet keeps its shape. 
if $\omega$ is not even linear in $k$, the envelope distorts as it
travels, because each frequency component moves at its own group
velocity.

### Where does the group velocity come from?

The derivation is short. Write the packet at time zero as
$\alpha(x,0) = \int A(k) e^{ikx} dk$, where $A(k)$ is the spectral
amplitude. At a later time

$$
\alpha(x,t) = \int A(k) e^{i(kx - \omega t)} dk
$$

If the packet is nearly monochromatic, so that $A(k)$ is sharply peaked
around $k_0$, then expand the dispersion relation to first order:
$\omega(k) \approx \omega_0 + (k-k_0)\omega_0'$. The integral
separates, and the part that remains depends on position and time only
through the combination $x - \omega_0' t$. That combination says the
envelope moves at $\omega_0' = \partial\omega/\partial k|_{k_0}$.

## How do you calculate in a dispersive medium?

The simplest example of a dispersive wave is a deep-water gravity wave,
where the dispersion relation is

$$
\omega = \sqrt{gk}
$$

The phase velocity is

$$
v_p = \frac{\omega}{k} = \sqrt{\frac{g}{k}}
$$

The group velocity is

$$
v_g = \frac{\partial \omega}{\partial k} = \frac{g}{2\sqrt{gk}} = \frac{1}{2}\sqrt{\frac{g}{k}}
$$

$v_g = v_p/2$. That ratio has a visible consequence: the
Kelvin wake behind a ship. The two wake arms meet the direction of
travel at an angle of $\arcsin(1/3) = 19.47°$, and this holds for every
speed, which is why the wake angle behind a slow dinghy and behind a fast
container ship is the same.

### What are the numbers for a deep-water wave?

Consider a deep-water wave with a wavelength of 20 m.

The wavenumber is $k = 2\pi/\lambda = 2\pi/20 = 0.314$ m⁻¹, and the
phase velocity is

$$
v_p = \sqrt{\frac{9.81}{0.314}} = \sqrt{31.2} = 5.59 \text{ m/s}
$$

The group velocity is half of that, at 2.79 m/s. A group of these
waves, launched together, spreads out as it travels, because each
component has a slightly different speed.

## How does light behave in a medium?

Light is dispersive in glass, which is why a prism splits white light
into a spectrum and why lenses suffer from chromatic aberration. The
phase velocity of light in a medium with refractive index $n$ is

$$
v_p = \frac{c}{n}
$$

The group velocity has the extra term

$$
v_g = \frac{c}{n} - \frac{\lambda_0 \partial n}{\partial \lambda_0} = v_p\left(1 + \frac{\lambda}{n}\frac{\partial n}{\partial \lambda}\right)
$$

For most transparent materials the refractive index decreases with
increasing wavelength, so $\partial n/\partial \lambda < 0$, and the group
velocity comes out slightly below the phase velocity. In a prism, blue
light is slowed more than red light, and the angles of refraction differ,
and the beam fans into colors.

A fiber optic cable is a good demonstration of the difference. 
group velocity dispersion causes pulses of light to spread as they
travel, and after enough distance the pulses overlap and the signal is
destroyed. One of the great practical uses of the theory is the
zero-dispersion wavelength, a particular color of light for which the
material dispersion and the waveguide dispersion very nearly cancel.

## Where does dispersion turn up in matter?

Quantum mechanics needed the same idea before it was needed for
engineering. Erwin Schrödinger solved his wave equation for a quantum
harmonic oscillator and introduced the superposition principle, and used it
to show that a compact state could persist. The following year
Werner Heisenberg published his paper on the uncertainty principle, showing
that Schrödinger's results applied to quantum harmonic oscillators and not,
for instance, to the Coulomb potential of an atom.

The price is spreading. The narrower a wave packet, the better
localized the position, and the larger the spread in momentum. In
1927 Paul Ehrenfest showed that the time for a matter wave packet of width
$\Delta x$ and mass $m$ to double is approximately

$$
T \approx \frac{m(\Delta x)^2}{\hbar}
$$

Because $\hbar$ is so small, a wave packet on the scale of a macroscopic
object spreads only over cosmic timescales. A packet the size of an
atom spreads so fast that it is unrecognizable within one orbit.

## Your turn

**A medium has $\omega = ck^2$. What are the phase and group
velocities?** $v_p = \omega/k = ck$, and $v_g = \partial\omega/\partial k = 2ck$, so the group moves twice as fast as the crests.

**Why can a single frequency not carry a sharp pulse?** Because a
finite-width signal needs a range of frequencies, and a range of
frequencies means a range of group velocities.

**The Kelvin wake angle is 19.47°. What is the ratio of group to phase
velocity for deep water waves?** $\sin(19.47°) = 1/3$, and since $v_g =
v_p/2$ the ratio is 0.5. The wake geometry involves $v_p/(2v_g)$, which
gives $1/3$.

**What happens to the dispersion of a pulse traveling through glass as
it gets longer?** It spreads more, because the different frequency
components accumulate more separation over a longer distance.

**Why does a narrow wave packet mean a large momentum spread?** Because
the Fourier transform of a narrow function is a wide one, and position and
momentum wave functions are Fourier transform pairs.

## What to take away

A real signal is a packet of many frequencies, and its envelope travels at
the group velocity while its crests travel at the phase velocity. The two
differ exactly when the dispersion relation is not linear, and that
difference is what makes a pulse distort. The same mathematics that
explains rainbows and fiber optics governs how a quantum particle spreads
out in space.