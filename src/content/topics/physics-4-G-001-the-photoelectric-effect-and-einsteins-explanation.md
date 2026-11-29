---
title: "The Photoelectric Effect and Einstein's Explanation"
level: 4
subject: physics
unit: "G"
order: 1
status: "available"
video: null
duration: null
cover: "Light ejects electrons from a metal. The wave picture of light cannot explain that, and the explanation that can gave us photons."
---
Light shines on a metal and electrons come out of it. And that seems
unremarkable until you ask two questions: why does a faint light knock
electrons out at all, and why does a bright light not knock them out
harder?

Neither answer fits the wave picture of light, and the failure of the
wave picture is what produced modern physics.

## The experiment that did not work

And the setup is simple. And a vacuum tube contains a metal surface,
the cathode, and a collector plate, the anode, with a variable
voltage between them. And light is shone on the cathode, and a
current is measured, and a curve of current against voltage is plotted.

And the classical wave prediction is that light carries energy
continuously and spread out over the wavefront. And so a brighter
light should push the electrons out harder, and a red light, being
merely a different frequency, should push them out if it is bright
enough.

And the measurements said something entirely different.

**First, there is a threshold frequency for each metal, below which no
photoelectrons are emitted at all, however bright the light.** For
cesium, that threshold is in the visible yellow region. For platinum
it is in the ultraviolet.

**Second, above the threshold, the maximum kinetic energy of the
emitted electrons depends only on the frequency of the light and not at
all on its intensity.** And a brighter light produces more electrons,
not faster ones.

**And third, the electrons are emitted essentially instantaneously, even
at very low light levels.** There is no delay at all for the energy to
build up.

And each of those three results breaks the wave picture of light.

## Einstein's explanation

And in 1905 Albert Einstein found the answer, and it was the step that
won him the Nobel Prize.

**Einstein proposed that light is not a continuous wave but a stream of
discrete packets of energy, now called photons, and that the energy of
each photon is proportional to the frequency of the light:**


$$
E = h\nu
$$


where $h$ is the Planck constant, $h = 6.62607015 \times 10^{-34}$ J·s,
an exact value by the definition of the SI system.

And with that one assumption everything falls into place.

**And the reason there is a threshold is that a single photon must carry
at least enough energy to free the electron from the metal.** And the
minimum energy needed to remove an electron from a surface is called the
work function, and it is written $\Phi$ or $W$.

**And the reason the electron's energy depends on the frequency and not
the brightness is that the brightness sets how many photons arrive per
second, and each photon hands over all of its energy to a single
electron.**

**And the reason there is no delay is that a single photon arriving
hands over its energy at once.** There is nothing to accumulate.

And Einstein wrote the whole thing as one equation, the photoelectric
equation:


$$
K_{max} = h\nu - \Phi
$$


## A worked calculation

And now some numbers. And ultraviolet light of wavelength 300 nm falls
on a cesium surface, whose work function is 2.14 eV.

**Step one, find the frequency of the light.**


$$
\nu = \frac{c}{\lambda} = \frac{2.998 \times 10^8 \text{ m/s}}{300 \times 10^{-9} \text{ m}} = 9.99 \times 10^{14} \text{ Hz}
$$


**Step two, find the energy of one photon.** And it is easier in
electronvolts, because 1 eV is $1.602 \times 10^{-19}$ J:


$$
E = h\nu = 6.62607015 \times 10^{-34} \times 9.99 \times 10^{14} = 6.62 \times 10^{-19} \text{ J}
$$



$$
E = \frac{6.62 \times 10^{-19}}{1.602 \times 10^{-19}} = 4.13 \text{ eV}
$$


**Step three, find the maximum kinetic energy of the electrons.**


$$
K_{max} = E - \Phi = 4.13 - 2.14 = 1.99 \text{ eV}
$$


**And that is the answer, and it is the whole theory in one subtraction.**
And in joules, $1.99$ eV is $3.19 \times 10^{-19}$ J.

**Step four, and this is the experimental check.** The experiment can
measure the maximum kinetic energy without measuring it directly,
because a retarding voltage can be applied to stop the fastest
electrons dead. And the work done by the retarding voltage must equal
the kinetic energy:


$$
eV_0 = K_{max}
$$


And so:


$$
V_0 = \frac{K_{max}}{e} = \frac{1.99 \text{ eV}}{e} = 1.99 \text{ V}
$$


**And the stopping potential is directly measurable, and it is a
straight line against frequency.** And Robert Millikan spent ten years
from 1916 building the apparatus to do this experiment properly, and he
confirmed Einstein's prediction to within a few percent, and he won the
Nobel Prize in 1921 for it.

And there is one more consequence worth having. **The threshold
frequency is just the frequency at which the photon's energy equals the
work function**, so:


$$
\nu_0 = \frac{\Phi}{h}
$$


And for cesium that is $2.14$ eV over $4.136 \times 10^{-15}$ eV·s,
which is $5.17 \times 10^{14}$ Hz, corresponding to a threshold
wavelength of 580 nm. And that is why cesium is used in
photoelectric devices: it is the most photosensitive of the common
metals.

## Where this left the physics

And the photoelectric effect was the sharpest evidence that light
behaves in two different ways depending on what you do with it.

**And the wave behavior is real.** And light interferes with itself, it
diffracts, and it refracts, and the wave equation describes all of
that exactly.

**And the particle behavior is also real.** And light carries momentum,
it exerts pressure, and in the photoelectric effect it delivers its
energy in discrete lumps.

And the resolution that took nearly a century to settle is that light
is not "sometimes a wave and sometimes a particle". It is a quantum
field, and what the experiments measure is the distribution of
individual photons, and the wave describes how that probability spreads
out.

And the practical consequences are everywhere. **Photoelectric cells
turn light into current, and that is how a burglar alarm, a light
meter and a solar cell work.** And the quantum description of light is
what makes the laser possible, and what makes the LED, and what makes
the phosphors in an X-ray screen.

## Your turn

**A: light of wavelength 500 nm falls on a metal with a work function
of 2.00 eV. What is the maximum kinetic energy of the emitted
electrons?** The photon energy is $1240/500 = 2.48$ eV, so
$K_{max} = 2.48 - 2.00 = 0.48$ eV.

**A: what is the stopping potential in that case?** 0.48 V, because
$eV_0 = K_{max}$.

**A: why does increasing the intensity of the light not change the
maximum kinetic energy of the electrons?** Because intensity sets the
number of photons arriving per second, and each electron absorbs only
one photon and gets only that photon's energy.

**A: what is the threshold wavelength for a metal with a work function
of 4.00 eV?** $\lambda_0 = 1240/4.00 = 310$ nm, which is in the
ultraviolet.

**A: why did Millikan's experiment matter so much?** Because it
measured the stopping potential, and hence the maximum kinetic energy,
as a function of frequency, and it showed that the slope of that
straight line was Planck's constant, which tested Einstein's prediction
quantitatively rather than qualitatively.

**A: light with a frequency below the threshold is turned up in
intensity. Will electrons be emitted?** No. The energy is spread over
more photons, each with too little energy to free an electron.

## What to take away

Light is delivered in quanta, each carrying energy $h\nu$, and that
single assumption explains the threshold frequency, the independence of
electron energy from light intensity, and the absence of any delay.
And the photoelectric equation $K_{max} = h\nu - \Phi$ gives the
energy of the fastest electrons, and the stopping potential measures it
directly.
