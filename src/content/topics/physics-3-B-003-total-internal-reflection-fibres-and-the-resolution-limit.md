---
title: "Total Internal Reflection and Optical Fibers"
level: 3
subject: physics
unit: "B"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A fiber optic cable is a glass thread that carries light by refusing to let it out."
---
What happens to a ray of light traveling in water when it meets the
surface at a shallow angle? It cannot get out: it bounces off the
surface as if the surface were a perfect mirror, and it stays in the
water.

This is the reason a fiber optic cable works, and it is a large part of
the reason a diamond sparkles.

This lesson is about that boundary behavior and the fibers built on it.
It ends with a different limit, the one that diffraction sets on how
sharply any lens can focus.

## When can a ray of light not leave?

**When waves are refracted from a medium of lower propagation speed
(higher refractive index) to a medium of higher propagation speed
(lower refractive index) — e.g., from water to air — the angle of
refraction is greater than the angle of incidence. As the angle of
incidence approaches a certain threshold, called the critical angle, the
angle of refraction approaches 90° and the refracted ray travels along
the boundary. Beyond the critical angle, there is no refracted ray at
all and the light is entirely reflected back: total internal
reflection.**

**The critical angle is fixed by the two refractive indices, through
Snell's law:**

$$
\sin\theta_c = \frac{n_2}{n_1}
$$

**where $n_1$ is the index of the denser medium and $n_2$ the index of
the less dense one.**

**The numbers are worth having.** For glass into air,
$\sin\theta_c = 1/1.50 = 0.667$ and $\theta_c = 41.8^\circ$. For water into
air, $\theta_c = 48.8^\circ$. **For diamond, with a refractive index of about
2.42, the critical angle is about 24.4°** — which is why a cut diamond
behaves so differently from a cut glass stone.

**It is a one-way street.** Light going from air into water can never be
trapped, because it is moving into the denser medium.

## How does the brilliant cut make a diamond bright?

**The first application of that is the diamond.** **The round "brilliant" cut of a diamond is designed to refract light
incident on the front facets, reflect it twice by total internal
reflection off the back facets, and transmit it out again through the
front facets, so that the stone looks bright.** **Diamond is
especially suitable for this treatment, because its high refractive index
and consequently small critical angle yield the desired behavior over a
wide range of viewing angles.**

**A fiber optic cable is the same physics at enormous scale.** **Optical
fibers typically include a core surrounded by a transparent cladding
material with a lower index of refraction. Light is kept in the core by
the phenomenon of total internal reflection which causes the fiber to
act as a waveguide.** The light bounces back and forth off the boundary
between the core and the cladding, zigzagging down the fiber, and almost
none of it escapes sideways.

**The engineering problem is that you cannot make the fiber
perfectly pure.** **Charles Kao and George Hockham of the British
company Standard Telephones and Cables were the first to promote the
idea that the attenuation in optical fibers could be reduced below 20
decibels per kilometer, making fibers a practical communication
medium, in 1965.** They proposed that the light-loss was caused by
impurities rather than by fundamental physical effects such as
scattering. **They were right.**

## What is the difference between single-mode and multi-mode fibers?

**Fibers come in two kinds, and the difference is about how many
paths the light can take down the core.**

**Fibers that support many propagation paths or transverse modes are
called multi-mode fibers, while those that support a single mode are
called single-mode fibers. Multi-mode fibers generally have a wider core
diameter and are used for short-distance communication links. Single-mode
fiber has a small numerical aperture.**

**The size of the acceptance cone is set by the refractive index
difference.** **The sine of the maximum angle from the fiber axis at
which light may enter is the numerical aperture of the fiber.** A high
numerical aperture lets you couple light in from a wide range of
angles, but it increases dispersion, because rays at different angles
take different paths and therefore different times to get to the end.

**Single-mode fiber wins on distance.** **Single-mode fibers are used
for most communication links longer than 1,050 meters**, because with
only one path, a pulse is not smeared out by rays arriving at different
times. A smaller smearing remains, since different colors of light
travel through the glass at slightly different speeds, and long links
have to correct for it.

## What is the resolution limit of a lens?

**In classical physics, diffraction is described by the Huygens–Fresnel
principle, and the result is that a circular aperture produces a central
bright disk surrounded by rings. The Rayleigh criterion for barely
resolving two point sources of light, such as stars seen through a
telescope, is that the center of the Airy disk for the first object
occurs at the first minimum of the Airy disk of the second. This means
that the angular resolution of a diffraction-limited system is:**

$$
\theta \approx 1.22\frac{\lambda}{D}
$$

**where $\theta$ is the angular resolution in radians, $\lambda$ is the
wavelength of the light, and $D$ is the diameter of the lens's
aperture.**

**The factor 1.22 is derived from a calculation of the position of the
first dark circular ring surrounding the central Airy disk of the
diffraction pattern.** The number is more precisely 1.21966989.

**There are two things to take from this.** Bigger aperture,
better resolution. Shorter wavelength, better resolution.

## How do you calculate the resolution limit?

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

**Convert to something more useful.** One radian is
$206{,}265$ arcseconds, so:

$$
\theta \approx 8.39 \times 10^{-8} \times 206{,}265 \approx 0.017\ \text{arcseconds}
$$

**Check it.** That is fine enough to separate the two components of a
double star a few light-years away, once the telescope has corrected for
the blurring caused by the air above it. **It is worth noticing what the
number depends on.** Double the aperture to 16 m and the resolution
halves to about 0.0087 arcseconds. **Move to ultraviolet, at
$\lambda = 100$ nm, and an 8 m aperture resolves to about 0.0031
arcseconds** — five and a half times better, from nothing more than
changing the wavelength of the light you use. Air absorbs ultraviolet
that short, so that telescope would have to be in space.

## Your turn

**What is the critical angle for light going from glass with index
1.6 into air?** $\sin\theta_c = 1/1.6 = 0.625$, so $\theta_c = 38.7^\circ$.

**A lens has a 0.10 m aperture and works at 600 nm. What is its
angular resolution?** $1.22 \times 600 \times 10^{-9}/0.10 = 7.3 \times
10^{-6}$ rad, about 1.5 arcseconds.

**Why must total internal reflection happen with the light starting
in the denser medium?** Because the critical angle is defined by
$n_2/n_1$, and it only exists when $n_1 > n_2$. Light going the other
way has no critical angle to exceed.

**Why is single-mode fiber better for long links?** Because with one
path, pulses are not smeared out by rays arriving at different times, so
they spread far less over distance.

**A grating has 5,000 lines per millimeter. What is the highest
diffraction order available at 500 nm?** $m \leq d/\lambda =
2.0\times10^{-7}/(5.0\times10^{-7}) = 0.4$, so only the zero order.

## What to take away

Light traveling in a dense medium that meets the boundary at more than
the critical angle from the normal cannot escape at all; it is entirely
reflected. That is total internal reflection, and it is what keeps light
inside a fiber and what makes a cut diamond bright. The same wave
physics that produced interference puts a floor under how sharply any
lens can focus: the Rayleigh criterion, $\theta \approx 1.22\lambda/D$,
which no amount of clever lens design can beat.
