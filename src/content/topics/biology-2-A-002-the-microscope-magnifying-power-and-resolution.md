---
title: "The Microscope: Magnifying Power and What It Resolves"
level: 2
subject: biology
unit: "A"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Magnification makes things bigger. Resolution makes them legible. Here is the physics that decides the smallest thing you can ever see."
---
Why do some microscope images show more detail than others at the same
size? The answer lies in two numbers that people often confuse, and only
one of them decides how much you can see.

**Magnification** is how much bigger the image is than the object.
**Resolution** is the smallest distance between two points at which you
can still tell them apart.

You can have all the magnification you like and still see nothing, and this lesson is about why.

## What are the two numbers of a light microscope?

A light microscope magnifies in two stages, first in the objective and
then in the eyepiece. The total is the product:

$$
M_{\text{total}} = M_{\text{objective}} \times M_{\text{eyepiece}}
$$

A typical eyepiece is 10x, and typical objectives are 4x, 10x, 40x and 100x, giving 40x, 100x, 400x and 1000x.

The 100x objective is the **oil immersion** lens. A drop of immersion
oil between the lens and the slide has nearly the same refractive index
as glass, so far less light is bent away at the interface. Without oil,
the same lens resolves noticeably worse and gives a dimmer image. The
oil has to be wiped off after use, because it dries, turns sticky and
collects dust on the front lens.

## What is empty magnification?

The useful magnification of a light microscope runs out at about **1000x**, and beyond that you get **empty magnification**, which enlarges the image without adding any information.

The reason lies in the physics of light.

When light passes through a small aperture, it spreads out by an amount
that depends on its wavelength. This spreading is **diffraction**.
Because of it, a point source produces a small disk in the image, called
an **Airy disk**, and the size of that disk limits how finely you can
separate two points.

The smallest resolvable distance $d$ is given by the **Rayleigh
criterion**, a close relative of the limit that Ernst Abbe worked out in
1873:

$$
d = \frac{0.61\lambda}{\mathrm{NA}}
$$

Here $\lambda$ is the wavelength of the light and $\mathrm{NA}$ is the **numerical aperture** of the lens, which is $n\sin\theta$, the refractive index of the medium times the sine of the half-angle of the cone of light that can enter the lens.

### How do you calculate a light microscope's resolution limit?

Take green light, near the middle of the visible range, at a wavelength
of **550 nanometers**, and a good oil immersion objective with a
numerical aperture of **1.4**, which is close to the maximum for an oil
lens.

$$
d = \frac{0.61 \times 550\,\text{nm}}{1.4} = \frac{335.5}{1.4} = 239.6\,\text{nm} \approx 240\,\text{nm}
$$

That is about **0.24 micrometers**, and it is the floor for an ordinary
light microscope using green light, however good the lenses are and
however much you magnify. Violet light has a shorter wavelength and
brings it down to about 0.17 micrometers.

Now the practical consequence. A bacterium at 1 micrometer is
comfortably above the limit, and a mitochondrion 0.5 to 1 micrometer
wide is two to four times above it. A ribosome at 20 nanometers is
**twelve times below it**, and a typical virus at 100 nanometers is
below it too.

Better glass cannot fix this, because the limit comes from the
wavelength of the light itself.

## How do you read numerical aperture?

The numbers engraved on an objective tell you its **magnification** and
its **numerical aperture**, and the second one matters most for
resolution.

A 10x objective might have an NA of 0.25, a 40x might have 0.65, and a
100x oil lens might have 1.25 to 1.4.

There is a handy rule for the useful magnification. It is roughly the
numerical aperture multiplied by 1,000, so a 40x objective with an NA of
0.65 is useful up to a total of about 650x. Beyond that you only enlarge
the blur.

The smallest distance you can resolve is **inversely proportional to the
numerical aperture**, so doubling the NA halves it and shows detail
twice as fine. That is why lenses with a high NA are worth their price.

## What is an electron microscope?

The way around the diffraction limit is to change the wavelength, and
the electron microscope does exactly that.

Electrons are particles that also behave as waves, and the wavelength of
an electron depends on its momentum. In an electron microscope the
electrons are accelerated through a voltage, and a higher voltage means
a shorter wavelength.

### How do you calculate an electron's wavelength?

The wavelength is given by the de Broglie relation. Written in terms of
the voltage, it is:

$$
\lambda = \frac{h}{\sqrt{2 m e V}}
$$

Here $h$ is the Planck constant, $m$ is the electron mass, $e$ is the electron charge and $V$ is the accelerating voltage.

The values are $h = 6.626\times 10^{-34}$ joule seconds,
$m = 9.109\times 10^{-31}$ kilograms and $e = 1.602\times 10^{-19}$
coulombs.

At **100,000 volts**, or 100 kV, which is typical of a transmission
electron microscope:

$$
\lambda = \frac{6.626\times 10^{-34}}{\sqrt{2 \times 9.109\times 10^{-31} \times 1.602\times 10^{-19} \times 10^{5}}}
$$

$$
= \frac{6.626\times 10^{-34}}{\sqrt{2.92\times 10^{-44}}} = \frac{6.626\times 10^{-34}}{1.71\times 10^{-22}} = 3.88\times 10^{-12}\,\text{m}
$$

That is 3.9 picometers. At this voltage the electrons move at more than
half the speed of light, and correcting for relativity brings the
wavelength down to **3.7 picometers**. The green light used above has a
wavelength about 150,000 times longer.

The resolution does not improve by the same factor, because the magnetic
lenses that focus electrons are much poorer than glass ones. They can
use only a very narrow cone of electrons, with a numerical aperture of
about 0.01. Put that into the resolution formula:

$$
d = \frac{0.61 \times 3.7\times 10^{-12}\,\text{m}}{0.01} = 2.3\times 10^{-10}\,\text{m} = 0.23\,\text{nm}
$$

A 100 kV electron microscope resolves about **0.2 nanometers**, close to
the spacing between atoms in a solid. That is about **a thousand times
better** than the best ordinary light microscope.

The price is real. The specimen has to sit in a vacuum, which a living
cell would not survive, and the electron beam damages whatever it passes
through. Most biological samples are therefore fixed, sliced very thin
and stained with heavy metals, which scatter electrons well. The image
is a shadow made by that scattering.

## What are the two kinds of electron microscope?

A **transmission electron microscope** fires electrons through an
ultra-thin specimen, and the electrons that pass through form the image.
It shows internal structure at very high resolution, in a flat
two-dimensional view.

A **scanning electron microscope** sweeps a beam across the surface and
detects the electrons that come off each point. It has a lower
resolution but a huge depth of field, which is why SEM images of things
like pollen grains and red blood cells look three-dimensional.

Ernst Ruska and Max Knoll built the first electron microscope in Berlin
in 1931, and Ruska received half of the 1986 Nobel Prize in Physics for
it. Gerd Binnig and Heinrich Rohrer shared the other half for a
different instrument, the scanning tunneling microscope.

## How do you get past the resolution limit with light?

There is a final twist. The diffraction limit says that two points
closer than about 240 nanometers blur together when they shine at the
same time. If they shine at different times, they can be told apart.

**Super-resolution fluorescence** techniques use this. STED shines a
ring of light that switches the fluorescence off everywhere except in a
tiny central spot, and it scans that spot across the cell. PALM switches
on a few molecules at a time, finds the center of each one, and adds
thousands of such frames together. Stefan Hell and Eric Betzig, who
developed them, shared the 2014 Nobel Prize in Chemistry with William
Moerner.

Electron microscopes have improved too. Aberration-corrected lenses have
pushed the best of them well under 50 picometers. **Cryo-electron
microscopy** freezes specimens in glass-like ice, so they need no fixing
or staining. It gave early maps of ribosomes in the 1990s, it now shows
large complexes in atomic detail, and its developers received the 2017
Nobel Prize in Chemistry. The first atomic structures of ribosomes came
from X-ray crystallography around the year 2000.

## Your turn

**What is the total magnification with a 15x eyepiece and a 40x objective?** 600x.

**A light microscope uses light of wavelength 500 nm with a numerical aperture of 0.65. What is its resolution?** $0.61 \times 500/0.65 = 469$ nm, so about 0.47 micrometers.

**Why does a light microscope stop being useful past about 1000x?**
Because the diffraction limit of visible light is about 200 to 240
nanometers, and beyond that the magnification only enlarges the blur.

**Why is oil used with the 100x objective?** Oil has nearly the same refractive index as glass, so much less light is bent away at the interface, and more light enters the lens, which improves both brightness and resolution.

**A virus is 80 nm across. Can a light microscope resolve it?** No. An
ordinary light microscope resolves about 200 to 240 nm at best, so an 80
nm virus is below the limit.

## What to take away

Magnification enlarges the image, and resolution decides how much
information it contains. The diffraction limit of $0.61\lambda/\mathrm{NA}$ stops
an ordinary light microscope at about 240 nanometers, which is why
ribosomes and viruses need something else. The electron microscope uses
a far shorter wavelength, and at 100 kV it resolves about 0.2
nanometers. Super-resolution methods go further with light by making
neighboring molecules shine at different times.
