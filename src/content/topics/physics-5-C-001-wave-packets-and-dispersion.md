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
A single wave with a single frequency is an idealization that nature almost
never produces. And a pulse of sound, a flash of light, a click of a
mouse and a burst of radio signal are all real signals, and all of them are
made of many frequencies mixed together.

And when you mix many frequencies, the mixture does not always travel at
the speed of one of its parts. And that fact, which took a century and a
half to understand, is called dispersion, and it explains why a prism
splits light, why a rainbow forms, and why a pulse in an optical fiber
spreads out as it travels.

## What a wave packet is

**A wave packet is a short burst of localized wave action that travels as
a unit, outlined by an envelope.**

And a wave packet can be analyzed into, or synthesized from, a
potentially infinite set of component sinusoidal waves of different
wavenumbers, with phases and amplitudes arranged so that they interfere
constructively over a small region of space and destructively everywhere
else.

And the stone thrown into a still pond makes the shape of this. And the
expanding ring is the wave group, and inside it are individual crests
moving faster than the group as a whole.

And there is a hard constraint here. And any signal of limited width in
time or space requires many frequency components clustered around a center
frequency, with a bandwidth inversely proportional to that width. And a
single pure tone could not deliver a sharp pulse.

## Two speeds

And to describe a wave packet you need two velocities, not one.

And the phase velocity is the speed of one crest:

$$
v_p = \frac{\omega}{k}
$$

And the group velocity is the speed of the envelope, the packet as a whole:

$$
v_g = \frac{\partial \omega}{\partial k}
$$

And the function $\omega(k)$ that relates angular frequency to angular
wavenumber is called the dispersion relation, and it is the whole story.
And if $\omega$ is directly proportional to $k$, then $v_g = v_p$ exactly
and a wave of any shape travels undistorted. And if $\omega = ak + b$ with
$b \neq 0$, the two velocities differ but the packet keeps its shape. And
if $\omega$ is not even linear in $k$, the envelope distorts as it
travels, because each frequency component moves at its own group
velocity.

### Where the group velocity comes from

And the derivation is short. And write the packet at time zero as
$\alpha(x,0) = \int A(k) e^{ikx} dk$, where $A(k)$ is the spectral
amplitude. And at a later time

$$
\alpha(x,t) = \int A(k) e^{i(kx - \omega t)} dk
$$

And if the packet is nearly monochromatic, so that $A(k)$ is sharply peaked
around $k_0$, then expand the dispersion relation to first order:
$\omega(k) \approx \omega_0 + (k-k_0)\omega_0'$. And the integral
separates, and the part that remains depends on position and time only
through the combination $x - \omega_0' t$. And that combination says the
envelope moves at $\omega_0' = \partial\omega/\partial k|_{k_0}$.

## Worked calculation: a dispersive medium

And the simplest example of a dispersive wave is a deep-water gravity wave,
where the dispersion relation is

$$
\omega = \sqrt{gk}
$$

And the phase velocity is

$$
v_p = \frac{\omega}{k} = \sqrt{\frac{g}{k}}
$$

And the group velocity is

$$
v_g = \frac{\partial \omega}{\partial k} = \frac{g}{2\sqrt{gk}} = \frac{1}{2}\sqrt{\frac{g}{k}}
$$

And so $v_g = v_p/2$. And that ratio has a visible consequence: the
Kelvin wake behind a ship. And the two wake arms meet the direction of
travel at an angle of $\arcsin(1/3) = 19.47°$, and this holds for every
speed, which is why the wake angle behind a slow dinghy and behind a fast
container ship is the same.

### The numbers

And consider a deep-water wave with a wavelength of 20 m.

And the wavenumber is $k = 2\pi/\lambda = 2\pi/20 = 0.314$ m⁻¹, and the
phase velocity is

$$
v_p = \sqrt{\frac{9.81}{0.314}} = \sqrt{31.2} = 5.59 \text{ m/s}
$$

And the group velocity is half of that, at 2.79 m/s. And a group of these
waves, launched together, spreads out as it travels, because each
component has a slightly different speed.

## Light in a medium

And light is dispersive in glass, which is why a prism splits white light
into a spectrum and why lenses suffer from chromatic aberration. And the
phase velocity of light in a medium with refractive index $n$ is

$$
v_p = \frac{c}{n}
$$

And the group velocity has the extra term

$$
v_g = \frac{c}{n} - \frac{\lambda_0 \partial n}{\partial \lambda_0} = v_p\left(1 + \frac{\lambda}{n}\frac{\partial n}{\partial \lambda}\right)
$$

And for most transparent materials the refractive index decreases with
increasing wavelength, so $\partial n/\partial \lambda < 0$, and the group
velocity comes out slightly below the phase velocity. And in a prism, blue
light is slowed more than red light, and the angles of refraction differ,
and the beam fans into colors.

And a fiber optic cable is a good demonstration of the difference. And
group velocity dispersion causes pulses of light to spread as they
travel, and after enough distance the pulses overlap and the signal is
destroyed. And one of the great practical uses of the theory is the
zero-dispersion wavelength, a particular color of light for which the
material dispersion and the waveguide dispersion very nearly cancel.

## Where it turns up in matter

And quantum mechanics needed the same idea before it was needed for
engineering. And Erwin Schrödinger solved his wave equation for a quantum
harmonic oscillator and introduced the superposition principle, and used it
to show that a compact state could persist. And the following year
Werner Heisenberg published his paper on the uncertainty principle, showing
that Schrödinger's results applied to quantum harmonic oscillators and not,
for instance, to the Coulomb potential of an atom.

And the price is spreading. And the narrower a wave packet, the better
localized the position, and the larger the spread in momentum. And in
1927 Paul Ehrenfest showed that the time for a matter wave packet of width
$\Delta x$ and mass $m$ to double is approximately

$$
T \approx \frac{m(\Delta x)^2}{\hbar}
$$

And because $\hbar$ is so small, a wave packet on the scale of a macroscopic
object spreads only over cosmic timescales. And a packet the size of an
atom spreads so fast that it is unrecognizable within one orbit.

## Your turn

**A medium has $\omega = ck^2$. What are the phase and group
velocities?** $v_p = \omega/k = ck$, and $v_g = \partial\omega/\partial k = 2ck$, so the group moves twice as fast as the crests.

**Why can a single frequency not carry a sharp pulse?** Because a
finite-width signal needs a range of frequencies, and a range of
frequencies means a range of group velocities.

**The Kelvin wake angle is 19.47°. What is the ratio of group to phase
velocity for deep water waves?** $\sin(19.47°) = 1/3$, and since $v_g =
v_p/2$ the ratio is 0.5. And the wake geometry involves $v_p/(2v_g)$, which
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
difference is what makes a pulse distort. And the same mathematics that
explains rainbows and fiber optics governs how a quantum particle spreads
out in space.