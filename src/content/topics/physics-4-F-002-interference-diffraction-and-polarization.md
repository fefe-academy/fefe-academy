---
title: "Interference, Diffraction and Polarization"
level: 4
subject: physics
unit: "F"
order: 2
status: "available"
video: null
duration: null
cover: "Light through two slits makes stripes. Electrons through two slits make the same stripes, and that single fact is the sharpest test in physics."
---
Thomas Young ran a light beam through two narrow slits in 1801 and
found that the screen behind them was striped. And a century later,
Louis de Broglie fired electrons at a crystal and got the same stripes
from matter.

And that result is the sharpest test in all of physics, because waves
add and particles do not.

## Interference

**Interference is the superposition of two or more waves, and the
resulting amplitude at a point depends on the difference in the
distances from the source to that point.**

And the path difference determines everything. And when the two waves
have traveled distances $r_1$ and $r_2$, the path difference is
$\delta = r_1 - r_2$, and the phase difference is:


$$
\Delta\phi = \frac{2\pi \delta}{\lambda}
$$


And then:

- **Constructive interference**, a bright fringe, occurs when $\delta = n\lambda$ for integer $n$.
- **Destructive interference**, a dark fringe, occurs when $\delta = (n + \tfrac{1}{2})\lambda$.

**And for Young's double slit**, with slit separation $d$ and screen
distance $L$, the fringe spacing is:


$$
\Delta y = \frac{\lambda L}{d}
$$


And that is a beautifully simple formula, and it is worth a worked
example.

**And here it is.** And a double slit is set up with slit separation
0.20 mm, illuminated with light of wavelength 500 nm, and the screen is
2.0 m away.


$$
\Delta y = \frac{\lambda L}{d} = \frac{500 \times 10^{-9} \text{ m} \times 2.0 \text{ m}}{0.20 \times 10^{-3} \text{ m}} = 5.0 \text{ mm}
$$


**And so the fringes are 5 mm apart.** And that number is small, and
that is why you need a magnifying glass to see them, and why the
experiment needs a dark room.

**And a diffraction grating does the same job with many slits**, and
because many slits give much narrower peaks, a grating separates
wavelengths far better than two slits. The condition for a principal
maximum is:


$$
d \sin\theta = n\lambda
$$


And with a grating of 600 lines per millimeter, so that $d = 1.667
\times 10^{-6}$ m, the first-order maximum for 500 nm light is at
$\sin\theta = 500 \times 10^{-9} / 1.667 \times 10^{-6} = 0.30$, so
$\theta = 17.5$ degrees. And a spectrometer built on that principle is
how we know the composition of stars.

## Diffraction

**Diffraction is the spreading of a wave into the region beyond an
aperture or around an obstacle, and it is caused by the interference of
many wavelets originating from the edges of the aperture.**

And for a single slit of width $a$, the minima occur at:


$$
a \sin\theta = n\lambda \qquad n = 1, 2, 3, \ldots
$$


And the width of the central bright maximum, from the first minimum on
one side to the first on the other, is:


$$
w = \frac{2\lambda L}{a}
$$


And note the trade. **A narrower slit gives a wider pattern, and a
wider slit gives a narrower one.** And diffraction and interference are
the same physics viewed from different ends: interference is between a
few coherent sources, diffraction is the superposition of many.

**And diffraction is why shadows are not perfectly sharp.** And a light
source that is not effectively a point blurs the shadow edges further,
and that is the penumbra. And it is why the observation that light
bends into the shadow region defeated the corpuscular theory of light.

**And here is the resolution limit.** And two points of light can only
be distinguished as separate if the diffraction pattern of one does
not swamp the other. And the Rayleigh criterion for a circular aperture
of diameter $D$ is:


$$
\sin\theta = 1.22 \frac{\lambda}{D}
$$


And for the Hubble Space Telescope with a 2.4 m mirror observing at
visible wavelengths, the smallest resolvable angle is about 0.05
arcseconds, which is what resolved the Pillars of Creation in the
Eagle Nebula.

## Polarization

**Polarization is the orientation of the oscillations of a wave, and it
is a property that transverse waves have and longitudinal waves do
not.**

And the reason is simple. **A longitudinal wave, like sound, has
molecules oscillating back and forth along the direction the wave
travels, so there is no sideways direction to be perpendicular to, and
so longitudinal waves cannot be polarized.** And a transverse wave, like
light, has oscillations in a plane perpendicular to its direction, and
there are many such planes to choose from.

And the tool for producing and analyzing polarization is a polarizer,
and the law that governs it is Malus's law.

**Malus's law states that when a perfect polarizer is placed in a
polarized beam of light, the intensity of the light that passes through
is given by:**


$$
I = I_0 \cos^2\theta
$$


where $I_0$ is the incident intensity and $\theta$ is the angle
between the polarization direction of the incident light and the
transmission axis of the polarizer.

And that law has a striking consequence. **The intensity of
unpolarized light passing through a single polarizer is exactly half
the incident intensity**, because the average of $\cos^2\theta$ over all
angles is one half.

**And a worked example.** And light of intensity $I_0$ passes through
one polarizer and then through a second, with the angle between their
axes at 60 degrees.

**Step one, after the first polarizer.** Unpolarized light in, half
out:


$$
I_1 = \frac{I_0}{2}
$$


**Step two, after the second polarizer.** Apply Malus's law with
$\theta = 60$ degrees:


$$
I_2 = I_1 \cos^2 60^\circ = \frac{I_0}{2} \times 0.25 = \frac{I_0}{8}
$$


**And so one eighth of the original light gets through.** And if the
two axes are at 90 degrees, the transmitted intensity is zero, and
those polarizers are said to be crossed. And that is the principle
behind every pair of sunglasses you own, and behind the polarizing
filters on almost every camera lens.

In practice no polarizer is perfect. **Polaroid-type polarizers
transmit about 38% of unpolarized light and have an extinction ratio
of around 1:500, while a Glan-Taylor prism has an extinction ratio of
about 1:10⁶.**

And one more piece of physics. **At a specific angle of incidence,
called the Brewster angle, the reflected light is completely
polarized**, and for light going from air into glass that angle is
about 56 degrees. And that is why polarized sunglasses cut glare from
roads and water.

## Your turn

**A: light of wavelength 600 nm falls on a double slit with separation
0.15 mm, and the screen is 1.5 m away. What is the fringe spacing?**
$\Delta y = 600 \times 10^{-9} \times 1.5 / 0.15 \times 10^{-3} = 6.0$ mm.

**A: why does the wavelength of light not change when it passes into
glass?** Because the frequency is set by the source, and the number of
wave crests per second cannot change at a boundary. The speed changes
and the wavelength changes with it.

**A: polarized light of intensity $I_0$ hits a polarizer at 45
degrees. How much gets through?** $I_0 \cos^2 45^\circ = 0.50 I_0$.

**A: can sound waves be polarized?** No, because sound is
longitudinal. The molecules oscillate along the direction the wave
travels, leaving no perpendicular direction to be polarized in.

**A: a single slit of width 0.10 mm is used with light of wavelength
500 nm, and the screen is 1.0 m away. What is the width of the central
maximum?** $w = 2\lambda L/a = 2 \times 500 \times 10^{-9} \times 1.0 /
0.10 \times 10^{-3} = 10$ mm.

## What to take away

Interference and diffraction are the same physics, and the fringe
spacing in a double slit is $\lambda L / d$, while a grating resolves
wavelengths better because its peaks are narrower. And diffraction sets
a hard limit on how finely any instrument resolves two points, through
the Rayleigh criterion. And polarization belongs to transverse waves
only, and Malus's law governs what happens when polarized light passes
through a polarizer.
