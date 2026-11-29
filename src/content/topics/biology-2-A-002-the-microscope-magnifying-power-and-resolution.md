---
title: "The Microscope: Magnifying Power and What It Resolves"
level: 2
subject: biology
unit: "A"
order: 2
status: "available"
video: null
duration: null
cover: "Magnification makes things bigger. Resolution makes them legible. Here is the physics that decides the smallest thing you can ever see."
---
And two numbers get confused more than any others in microscopy, and the difference between them is the difference between a useful image and a useless one.

And **magnification** is how much bigger the image is than the object. And **resolution** is the smallest distance between two points at which you can still tell that they are two points and not one.

And you can have all the magnification you like and still see nothing, and this lesson is about why.

## The two numbers of a light microscope

And a school microscope has two adjustable magnifications. And the total is the product:

$$
M_{total} = M_{objective} \times M_{eyepiece}
$$

And a typical eyepiece is 10x, and typical objectives are 4x, 10x, 40x and 100x, giving 40x, 100x, 400x and 1000x.

And the 100x objective is the **oil immersion** lens, and it works because a drop of immersion oil between the lens and the slide has nearly the same refractive index as glass, and so far less light is bent away at the interface. And without oil, the same lens resolves noticeably worse, and it also gives a dimmer image, which is why the oil must be cleaned off after use, because it is corrosive to the seals.

## Empty magnification

And here is the thing that frustrates everyone who pushes a school microscope to 1000x. And the useful magnification of a light microscope runs out at about **1000x**, and beyond that you get **empty magnification**, which enlarges the image without adding any information.

And the reason is the physics of light itself.

And when light passes through a tiny aperture, it does not travel in a straight line, it spreads, and it spreads by an amount that depends on the wavelength. And this spreading is **diffraction**, and it means that a point source does not produce a point in the image but a small disc, called an **Airy disc**, and the size of that disc is the limit on how finely you can separate two points.

And the **Abbe diffraction limit**, worked out by Ernst Abbe in 1873, gives the smallest resolvable distance $d$:

$$
d = \frac{0.61\lambda}{NA}
$$

And where $\lambda$ is the wavelength of the light and $NA$ is the **numerical aperture** of the lens, which is $n\sin\theta$, the refractive index of the medium times the sine of the half-angle of the cone of light that can enter the lens.

### Worked calculation: the resolution limit of a light microscope

And take visible light at the blue-green end of the useful range, at a wavelength of **550 nanometers**, and a good oil immersion objective with a numerical aperture of **1.4**, which is close to the theoretical maximum for a light microscope.

And:

$$
d = \frac{0.61 \times 550\,\text{nm}}{1.4} = \frac{335.5}{1.4} = 239.6\,\text{nm} \approx 240\,\text{nm}
$$

And that is about **0.24 micrometers**, and it is the hard floor for any light microscope, no matter how good the lenses are or how much you magnify.

And now the practical consequence. And a bacterium at 1 micrometer is comfortably above the limit, and a mitochondrion at 0.5 to 1 micrometer is just above it, and a ribosome at 20 nanometers is **twelve times below it**, and a typical virus at 100 nanometers is below it too.

And so no amount of clever lens-making with visible light will ever show you a ribosome, and that is not a practical limitation, it is a statement about the wavelength of light.

## Numerical aperture and how to read it

And the number engraved on an objective tells you its **magnification** and its **numerical aperture**, and the second one is the one that matters for resolution.

And a 10x objective might have an NA of 0.25, and a 40x might have 0.65, and the 100x oil might have 1.4.

And there is a useful rule for working out the useful magnification of an objective. And it is roughly the numerical aperture multiplied by 1000, so a 40x objective with an NA of 0.65 is useful up to about 650x, and beyond that you are wasting light.

And a second rule is that the **resolution improves with square root of the numerical aperture**, so doubling the NA improves the resolution by about 1.4 times and not twice, which is why lenses are expensive.

## The electron microscope

And the way round the diffraction limit is to change the wavelength, and the electron microscope does exactly that.

And electrons are particles, and particles have wave properties, and the wavelength of an electron depends on its momentum. And in an electron microscope the electrons are accelerated through a voltage, and a higher voltage means a shorter wavelength.

### Worked calculation: the wavelength of an electron

And the wavelength is given by the de Broglie relation, and in the form used in microscopy:

$$
\lambda = \frac{h}{\sqrt{2 m e V}}
$$

And where $h$ is the Planck constant, $m$ is the electron mass, $e$ is the electron charge and $V$ is the accelerating voltage.

And plug in the values, and $h = 6.626\times 10^{-34}$ joule seconds, $m = 9.109\times 10^{-31}$ kilograms, $e = 1.602\times 10^{-19}$ coulombs.

And at **100,000 volts**, which is 100 kV, and typical of a transmission electron microscope:

$$
\lambda = \frac{6.626\times 10^{-34}}{\sqrt{2 \times 9.109\times 10^{-31} \times 1.602\times 10^{-19} \times 10^{5}}}
$$

$$
= \frac{6.626\times 10^{-34}}{\sqrt{2.92\times 10^{-44}}} = \frac{6.626\times 10^{-34}}{1.71\times 10^{-22}} = 3.88\times 10^{-12}\,\text{m}
$$

And that is **3.9 picometers**, and compare it with the 550 nanometers of visible light, which is 140,000 times longer.

And now put that into the resolution formula:

$$
d = \frac{0.61 \times 3.88\times 10^{-12}\,\text{m}}{1.4} = 1.7\times 10^{-12}\,\text{m} = 1.7\,\text{pm}
$$

And so a 100 kV electron microscope resolves about **1.7 picometers**, and it can see individual atoms, and it is about **140,000 times better** than the best light microscope.

And the price is real. And the specimen has to be in a vacuum, and it has to be dead and fixed and stained with heavy metals, because electrons do not pass through a living cell, and the image is a shadow of electron scattering rather than a picture of the living thing, and the sample is destroyed.

## The two kinds of electron microscope

And a **transmission electron microscope** fires electrons through an ultra-thin specimen, and the electrons that pass through unscattered form the image, and it gives you internal structure at very high resolution, and it gives a flat two-dimensional view.

And a **scanning electron microscope** sweeps a beam across the surface and detects the electrons emitted from each point, and it gives you a three-dimensional-looking image of the surface, and it has a lower resolution but a huge depth of field, which is why SEM images of things like pollen grains and red blood cells look three-dimensional.

And Ernst Ruska and Gerd Binnig built the first working electron microscope, and they shared the Nobel Prize in 1986.

## Getting past the limit

And there is a final twist, and it is a good one, and it is that the diffraction limit is a limit on **far-field** imaging, where the light is collected by a lens.

And several techniques break it, and they work by different routes. And **super-resolution fluorescence** techniques such as STED and PALM use the fact that you can switch fluorescence off in most of a field and then switch on a small subset, and by doing that many times you can build up an image finer than the diffraction limit. And Stefan Hell shared the 2014 Nobel Prize in Chemistry for the STED microscope.

And **electron microscopy** has been pushed further with aberration-corrected lenses, and the current record for resolving individual atoms is well under 50 picometers. And **cryo-electron microscopy**, in which specimens are frozen in glass ice rather than being chemically fixed and stained, has become the method of choice for structure work on large complexes, and it produced the first high-resolution images of ribosomes in 2009.

## Your turn

**A: what is the total magnification with a 15x eyepiece and a 40x objective?** 600x.

**A: a light microscope uses light of wavelength 500 nm with a numerical aperture of 0.65. What is its resolution?** $0.61 \times 500/0.65 = 469$ nm, so about 0.47 micrometers.

**A: why does a school microscope stop being useful past about 1000x?** Because the diffraction limit of visible light is about 200 to 240 nanometers, and beyond that the magnification only enlarges the blur.

**A: why is oil used with the 100x objective?** Oil has nearly the same refractive index as glass, so much less light is bent away at the interface, and more light enters the lens, which improves both brightness and resolution.

**A: a virus is 80 nm across. Can a light microscope resolve it?** No. The best light microscope resolves about 240 nm, so an 80 nm virus is below the limit.

**A: how much better is a 100 kV electron microscope than a light microscope?** Its wavelength is about 140,000 times shorter, so its resolution is of the order of a couple of picometers against about 240 nanometers.

## What to take away

Magnification enlarges the image and resolution decides whether the image contains information, and only the second one matters. And the Abbe limit of $0.61\lambda/NA$ caps a light microscope at about 240 nanometers, which is why ribosomes and viruses need something else. And the electron microscope changes the wavelength rather than the lens, and at 100 kV it resolves individual atoms. And the techniques that go further still work by breaking the assumptions behind the limit rather than the limit itself.
