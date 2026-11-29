---
title: "Total Internal Reflection, Optical Fibres and the Resolution Limit"
level: 3
subject: physics
unit: "B"
order: 3
status: "available"
video: null
duration: null
cover: "A fibre optic cable is a glass thread that carries light by refusing to let it out."
---
A ray of light travelling in water at a steep angle to the surface
cannot get out. It hits the boundary and comes straight back.

This is the reason a fibre optic cable works, the reason a diamond
sparkles, and the reason a lens has a hard limit on how sharply it can
focus.

This lesson is about that boundary behaviour, about the fibres built on
it, and about the diffraction limit that no lens can beat.

## When the ray cannot leave

**When waves are refracted from a medium of lower propagation speed
(higher refractive index) to a medium of higher propagation speed
(lower refractive index) — e.g., from water to air — the angle of
refraction is greater than the angle of incidence. As the angle of
incidence approaches a certain threshold, called the critical angle, the
angle of refraction approaches 90° and the refracted ray travels along
the boundary. Beyond the critical angle, there is no refracted ray at
all and the light is entirely reflected back: total internal
reflection.**

**And the critical angle is fixed by the two refractive indices, through
Snell's law:**


$$
\sin\theta_c = \frac{n_2}{n_1}
$$


**where $n_1$ is the index of the denser medium and $n_2$ the index of
the less dense one.**

**And the numbers are worth having.** For glass into air,
$\sin\theta_c = 1/1.50 = 0.667$ and $\theta_c = 41.8°$. For water into
air, $\theta_c = 48.8°$. **And for diamond, with a refractive index of
about 2.42, the critical angle is about 24.5°** — which is why a cut
diamond behaves so differently from a cut glass stone.

**And it is a one-way street.** Light going from air into water can
never be trapped, because the denser medium is the other way round.

## The brilliant cut

**And the first application of that is the diamond.** **The round "brilliant" cut of a diamond is designed to refract light
incident on the front facets, reflect it twice by total internal
reflection off the back facets, and transmit it out again through the
front facets, so that the stone looks bright.** **And diamond is
especially suitable for this treatment, because its high refractive index
and consequently small critical angle yield the desired behavior over a
wide range of viewing angles.**

**And a fibre optic cable is the same physics at enormous scale.**
**Optical fibers typically include a core surrounded by a transparent
cladding material with a lower index of refraction. Light is kept in the
core by the phenomenon of total internal reflection which causes the
fiber to act as a waveguide.** The light bounces back and forth off the
boundary between the core and the cladding, zigzagging down the fibre,
and none of it escapes sideways.

**And the engineering problem is that you cannot make the fibre
perfectly pure.** **Charles Kao and George Hockham of the British
company Standard Telephones and Cables were the first to promote the
idea that the attenuation in optical fibers could be reduced below 20
decibels per kilometer, making fibers a practical communication
medium, in 1965.** They proposed that the light-loss was caused by
impurities rather than by fundamental physical effects such as
scattering. **And they were right.**

## Single mode and multi mode

**And fibres come in two kinds, and the difference is about how many
paths the light can take down the core.**

**Fibers that support many propagation paths or transverse modes are
called multi-mode fibers, while those that support a single mode are
called single-mode fibers. Multi-mode fibers generally have a wider core
diameter and are used for short-distance communication links. Single-mode
fiber has a small numerical aperture.**

**And the size of the acceptance cone is set by the refractive index
difference.** **The sine of the maximum angle from the fiber axis at
which light may enter is the numerical aperture of the fiber.** A high
numerical aperture lets you couple light in from a wide range of
angles, but it increases dispersion, because rays at different angles
take different paths and therefore different times to get to the end.

**And single-mode fibre wins on distance.** **Single-mode fibers are
used for most communication links longer than 1,050 metres**, because
there is only one path, so there is no dispersion penalty at all.

## The resolution limit

**In classical physics, diffraction is described by the Huygens–Fresnel
principle, and the result is that a circular aperture produces a
central bright disc surrounded by rings. The Rayleigh criterion for
barely resolving two point sources of light, such as stars seen through
a telescope, is that the center of the Airy disk for the first object
occurs at the first minimum of the Airy disk of the second. This means
that the angular resolution of a diffraction-limited system is:**


$$
\theta \approx 1.22\frac{\lambda}{D}
$$


**where $\theta$ is the angular resolution in radians, $\lambda$ is the
wavelength of the light, and $D$ is the diameter of the lens'
aperture.**

**And the factor 1.22 is derived from a calculation of the position of
the first dark circular ring surrounding the central Airy disc of the
diffraction pattern.** The number is more precisely 1.21966989.

**And there are two things to take from this.** Bigger aperture,
better resolution. Shorter wavelength, better resolution.

## Worked example

**A telescope has an aperture of 8.0 m and observes in visible light at
a wavelength of 550 nm. What is the smallest angular separation it can
resolve?**

**Step one, the numbers.** $D = 8.0$ m, $\lambda = 550 \times 10^{-9}$
m.

**Step two, the Rayleigh criterion.**


$$
\theta \approx 1.22\frac{\lambda}{D}
$$


**Step three, substitute.**


$$
\theta \approx 1.22 \times \frac{550 \times 10^{-9}}{8.0} = 8.39 \times 10^{-8}\ \text{rad}
$$


**And convert to something more useful.** One radian is
$206\,265$ arcseconds, so:


$$
\theta \approx 8.39 \times 10^{-8} \times 206\,265 \approx 0.017\ \text{arcseconds}
$$


**And check it.** That is fine enough to separate the two components of
a double star a few light years away. **And it is worth noticing what
the number depends on.** Double the aperture to 16 m and the resolution
halves to about 0.0086 arcseconds. **And move to ultraviolet, at
$\lambda = 100$ nm, and the same 8 m aperture resolves to about 0.0032
arcseconds** — five times better, from nothing more than changing the
wavelength of the light you use.

## Your turn

**A: what is the critical angle for light going from glass with index
1.6 into air?** $\sin\theta_c = 1/1.6 = 0.625$, so $\theta_c = 38.7°$.

**A: a lens has a 0.10 m aperture and works at 600 nm. What is its
angular resolution?** $1.22 \times 600 \times 10^{-9}/0.10 = 7.3 \times
10^{-6}$ rad, about 1.5 arcseconds.

**A: why must total internal reflection happen with the light starting
in the denser medium?** Because the critical angle is defined by
$n_2/n_1$, and it only exists when $n_1 > n_2$. Light going the other
way has no critical angle to exceed.

**A: why is single-mode fibre better for long links?** Because with one
path there is no dispersion, so pulses spread far less over distance.

**A: a grating has 5,000 lines per millimetre. What is the highest
diffraction order available at 500 nm?** $m \leq d/\lambda =
2.0\times10^{-7}/5.0\times10^{-7} = 0.4$, so only the zero order.

## What to take away

Light travelling in a dense medium hits a boundary at a steep enough
angle and cannot escape at all; it is entirely reflected. That is total
internal reflection, and it is what keeps light inside a fibre and what
makes a cut diamond bright. And the same wave physics that produced
interference puts a floor under how sharply any lens can focus: the
Rayleigh criterion, $\theta \approx 1.22\lambda/D$, which no amount of
clever lens design can beat.
