---
title: "The Microscope: Magnifying Power and What It Resolves"
level: 2
subject: biology
unit: "A"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Magnification makes things bigger. Resolution makes them legible. Here is the physics that decides the smallest thing you can ever see."
---
Why does confusing two numbers matter in microscopy? Two numbers get confused more than any others, and their difference is the difference between a useful image and a useless one.

**Magnification** is how much bigger the image is than the object. **Resolution** is the smallest distance between two points at which you can still tell that they are two points and not one.

You can have all the magnification you like and still see nothing, and this lesson is about why.

## What are the two numbers of a light microscope?

A school microscope has two adjustable magnifications. The total is the product:

$$
M_{total} = M_{objective} \times M_{eyepiece}
$$

A typical eyepiece is 10x, and typical objectives are 4x, 10x, 40x and 100x, giving 40x, 100x, 400x and 1000x.

The 100x objective is the **oil immersion** lens, and it works because a drop of immersion oil between the lens and the slide has nearly the same refractive index as glass, and so far less light is bent away at the interface. Without oil, the same lens resolves noticeably worse, and it also gives a dimmer image, which is why the oil must be cleaned off after use, because it is corrosive to the seals.

## What is empty magnification?

Here is the thing that frustrates everyone who pushes a school microscope to 1000x. The useful magnification of a light microscope runs out at about **1000x**, and beyond that you get **empty magnification**, which enlarges the image without adding any information.

The reason is the physics of light itself.

When light passes through a tiny aperture, it does not travel in a straight line, it spreads, and it spreads by an amount that depends on the wavelength. This spreading is **diffraction**, and it means that a point source does not produce a point in the image but a small disc, called an **Airy disc**, and the size of that disc is the limit on how finely you can separate two points.

The **Abbe diffraction limit**, worked out by Ernst Abbe in 1873, gives the smallest resolvable distance $d$:

$$
d = \frac{0.61\lambda}{NA}
$$

Where $\lambda$ is the wavelength of the light and $NA$ is the **numerical aperture** of the lens, which is $n\sin\theta$, the refractive index of the medium times the sine of the half-angle of the cone of light that can enter the lens.

### How do you calculate a light microscope's resolution limit?

Take visible light at the blue-green end of the useful range, at a wavelength of **550 nanometers**, and a good oil immersion objective with a numerical aperture of **1.4**, which is close to the theoretical maximum for a light microscope.

$$
d = \frac{0.61 \times 550\,\text{nm}}{1.4} = \frac{335.5}{1.4} = 239.6\,\text{nm} \approx 240\,\text{nm}
$$

That is about **0.24 micrometers**, and it is the hard floor for any light microscope, no matter how good the lenses are or how much you magnify.

Now the practical consequence. A bacterium at 1 micrometer is comfortably above the limit, and a mitochondrion at 0.5 to 1 micrometer is just above it, and a ribosome at 20 nanometers is **twelve times below it**, and a typical virus at 100 nanometers is below it too.

No amount of clever lens-making with visible light will ever show you a ribosome, and that is not a practical limitation, it is a statement about the wavelength of light.

## How do you read numerical aperture?

The number engraved on an objective tells you its **magnification** and its **numerical aperture**, and the second one is the one that matters for resolution.

A 10x objective might have an NA of 0.25, and a 40x might have 0.65, and the 100x oil might have 1.4.

There is a useful rule for working out the useful magnification of an objective. It is roughly the numerical aperture multiplied by 1000, so a 40x objective with an NA of 0.65 is useful up to about 650x, and beyond that you are wasting light.

A second rule is that the **resolution improves with square root of the numerical aperture**, so doubling the NA improves the resolution by about 1.4 times and not twice, which is why lenses are expensive.

## What is an electron microscope?

The way round the diffraction limit is to change the wavelength, and the electron microscope does exactly that.

Electrons are particles, and particles have wave properties, and the wavelength of an electron depends on its momentum. In an electron microscope the electrons are accelerated through a voltage, and a higher voltage means a shorter wavelength.

### How do you calculate an electron's wavelength?

The wavelength is given by the de Broglie relation, and in the form used in microscopy:

$$
\lambda = \frac{h}{\sqrt{2 m e V}}
$$

Where $h$ is the Planck constant, $m$ is the electron mass, $e$ is the electron charge and $V$ is the accelerating voltage.

Plug in the values, and $h = 6.626\times 10^{-34}$ joule seconds, $m = 9.109\times 10^{-31}$ kilograms, $e = 1.602\times 10^{-19}$ coulombs.

At **100,000 volts**, which is 100 kV, and typical of a transmission electron microscope:

$$
\lambda = \frac{6.626\times 10^{-34}}{\sqrt{2 \times 9.109\times 10^{-31} \times 1.602\times 10^{-19} \times 10^{5}}}
$$

$$
= \frac{6.626\times 10^{-34}}{\sqrt{2.92\times 10^{-44}}} = \frac{6.626\times 10^{-34}}{1.71\times 10^{-22}} = 3.88\times 10^{-12}\,\text{m}
$$

That is **3.9 picometers**, and compare it with the 550 nanometers of visible light, which is 140,000 times longer.

Now put that into the resolution formula:

$$
d = \frac{0.61 \times 3.88\times 10^{-12}\,\text{m}}{1.4} = 1.7\times 10^{-12}\,\text{m} = 1.7\,\text{pm}
$$

A 100 kV electron microscope resolves about **1.7 picometers**, and it can see individual atoms, and it is about **140,000 times better** than the best light microscope.

The price is real. The specimen has to be in a vacuum, and it has to be dead and fixed and stained with heavy metals, because electrons do not pass through a living cell, and the image is a shadow of electron scattering rather than a picture of the living thing, and the sample is destroyed.

## What are the two kinds of electron microscope?

A **transmission electron microscope** fires electrons through an ultra-thin specimen, and the electrons that pass through unscattered form the image, and it gives you internal structure at very high resolution, and it gives a flat two-dimensional view.

A **scanning electron microscope** sweeps a beam across the surface and detects the electrons emitted from each point, and it gives you a three-dimensional-looking image of the surface, and it has a lower resolution but a huge depth of field, which is why SEM images of things like pollen grains and red blood cells look three-dimensional.

Ernst Ruska and Gerd Binnig built the first working electron microscope, and they shared the Nobel Prize in 1986.

## How do you get past the resolution limit?

There is a final twist, and it is a good one, and it is that the diffraction limit is a limit on **far-field** imaging, where the light is collected by a lens.

Several techniques break it, and they work by different routes. **Super-resolution fluorescence** techniques such as STED and PALM use the fact that you can switch fluorescence off in most of a field and then switch on a small subset, and by doing that many times you can build up an image finer than the diffraction limit. Stefan Hell shared the 2014 Nobel Prize in Chemistry for the STED microscope.

**Electron microscopy** has been pushed further with aberration-corrected lenses, and the current record for resolving individual atoms is well under 50 picometers. **Cryo-electron microscopy**, in which specimens are frozen in glass ice rather than being chemically fixed and stained, has become the method of choice for structure work on large complexes, and it produced the first high-resolution images of ribosomes in 2009.

## Your turn

**What is the total magnification with a 15x eyepiece and a 40x objective?** 600x.

**A light microscope uses light of wavelength 500 nm with a numerical aperture of 0.65. What is its resolution?** $0.61 \times 500/0.65 = 469$ nm, so about 0.47 micrometers.

**Why does a school microscope stop being useful past about 1000x?** Because the diffraction limit of visible light is about 200 to 240 nanometers, and beyond that the magnification only enlarges the blur.

**Why is oil used with the 100x objective?** Oil has nearly the same refractive index as glass, so much less light is bent away at the interface, and more light enters the lens, which improves both brightness and resolution.

**A virus is 80 nm across. Can a light microscope resolve it?** No. The best light microscope resolves about 240 nm, so an 80 nm virus is below the limit.

## What to take away

Magnification enlarges the image and resolution decides whether the image contains information, and only the second one matters. The Abbe limit of $0.61\lambda/NA$ caps a light microscope at about 240 nanometers, which is why ribosomes and viruses need something else. The electron microscope changes the wavelength rather than the lens, and at 100 kV it resolves individual atoms. The techniques that go further still work by breaking the assumptions behind the limit rather than the limit itself.
