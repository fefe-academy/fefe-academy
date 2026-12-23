---
title: "Light as Packets: The Photon and the Photoelectric Effect"
level: 4
subject: chemistry
unit: "A"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A dim lamp and a bright lamp of the same color knock electrons out of a metal at the same top speed. Change the color and the speed changes."
---
What does the chemistry you do with light rest on? It rests on one
strange fact. Light arrives in packets, and each packet either has
enough energy to do the job or does nothing at all.

That fact is what the photoelectric effect proved, and it is where the
quantum model begins.

## What is the problem with classical light?

**A classical wave carries energy smoothly and continuously.** Any amount
of energy can be delivered to any receiver, spread over any time, if you
wait long enough. A wave theory of light makes a definite prediction for
the photoelectric effect, and that prediction is wrong.

**The photoelectric effect is the emission of electrons from a material
caused by electromagnetic radiation such as ultraviolet light. Electrons
emitted in this manner are called photoelectrons.** The experiments
that reveal it are simple: a clean metal surface in an evacuated tube, a
light source, a collector electrode, and a variable voltage between them.

**The results disagree with classical electromagnetism, which predicts
that continuous light waves transfer energy to electrons, which would then
be emitted when they accumulate enough energy.** A classical account
predicts three things that do not happen.

- **Dim light should still work, given long enough.** Classical theory says
  a weak beam eventually builds up enough energy in an electron. It does
  not.
- **Brighter light should make the electrons faster.** It does not. It
  makes more of them.
- **There should be a threshold only in total energy delivered.** There is
  a threshold, and it depends on the frequency of the light and on
  nothing else.

**The last point is the killer. Electrons are dislodged only when the
light exceeds a certain frequency — regardless of the light's intensity or
duration of exposure.** A low-frequency beam at a high intensity does not
build up the energy required to produce photoelectrons, as would be the
case if light's energy accumulated over time from a continuous wave.

## What are Planck's quanta?

**The story starts in 1900, with a problem that had nothing to do with
chemistry.** Max Planck was trying to explain the radiation from a hot
object, the so-called black body, and the classical prediction failed
badly at short wavelengths. Planck's fix was radical: the energy stored
within a material object should be regarded as composed of an integer
number of discrete, equal-sized parts. The size of one of those
elements turned out to be proportional to the frequency of the radiation.
The constant $h$ is called the Planck constant, and it has the exact value
$6.62607015 \times 10^{-34}$ J·s when expressed in SI units.

**Then Albert Einstein took the idea one step further, in 1905.** He
proposed that light itself is made of discrete units of energy, rather
than waves that spread their energy continuously through space. In 1926
Gilbert N. Lewis gave these packets their name: photons.

**The photon energy is proportional to frequency**, which is the whole
content of the idea in one line:

$$
E = h\nu = \frac{hc}{\lambda}
$$

## What was Einstein's explanation?

**Einstein applied the photon idea to the photoelectric effect, and
the results fell out exactly.** If light is a stream of photons, and each
photon carries energy $h\nu$, then an electron absorbs one photon — all of
it or none of it — and if that energy exceeds the binding that holds the
electron in the metal, the electron is ejected.

**The kinetic energy of the fastest photoelectrons comes out as a
straight subtraction:**

$$
K_{\text{max}} = h\nu - W
$$

**$W$ is the work function of the surface, the minimum energy required
to remove an electron from the material.** It is sometimes denoted
$\Phi$. The subtraction is the whole story of the effect, because it
says the energy of the outgoing electron is set by the incoming photon
and the metal, and the brightness of the light does not appear in it at
all.

**If the work function is written as $W = h\nu_0$, the formula becomes
$K_{\text{max}} = h(\nu - \nu_0)$, where $\nu_0$ is the threshold frequency for
the given material.** Kinetic energy is positive, and $\nu > \nu_0$ is
required for the photoelectric effect to occur at all. Above that
frequency, the maximum kinetic energy of the photoelectrons and the
stopping voltage both rise linearly with frequency.

**The intensity of the light is a completely separate question.** It
controls how many photons arrive per second, and so it controls how many
electrons leave. It does not change how fast they are going.

**The experiment that measures this is short.** A negative voltage on
the collector prevents all but the highest-energy electrons from reaching
it. When no current is observed, the retarding voltage has stopped the
most energetic photoelectrons, of kinetic energy $K_{\text{max}}$. Since the
work done by the retarding potential in stopping an electron of charge $e$
is $eV_0$:

$$
eV_0 = K_{\text{max}} = h\nu - W
$$

**The units are worth pausing on.** The energy of one photon is utterly
tiny, so chemists quote it per mole, using 1 eV per particle = 96.485
kJ/mol.

## How do you calculate photon and photoelectron energy?

Low-pressure sodium lamps, the ones that make a street look bright
yellow, emit almost all their light in a close pair of lines near 589
nm.

**Question: what is the energy of one mole of photons at 589 nm, and would
they eject photoelectrons from a metal whose work function is 2.00 eV?**

**Step one, the energy of one photon.** Use $E = hc/\lambda$ with
$h = 6.626 \times 10^{-34}$ J·s, $c = 2.998 \times 10^8$ m/s and
$\lambda = 589 \times 10^{-9}$ m:

$$
E = \frac{(6.626 \times 10^{-34})(2.998 \times 10^8)}{589 \times 10^{-9}} = 3.37 \times 10^{-19}\ \text{J per photon}
$$

**Step two, the same energy per mole.** Multiply by the Avogadro constant
$6.022 \times 10^{23}$:

$$
E = (3.37 \times 10^{-19})(6.022 \times 10^{23}) = 203\ \text{kJ mol}^{-1}
$$

**Step three, compare with the work function.** The work function of 2.00 eV
is $(2.00)(96.485) = 193$ kJ/mol. 203 kJ/mol is larger than
193 kJ/mol, so **the photons do carry enough energy to eject electrons**.

**Step four, the maximum kinetic energy.**

$$
K_{\text{max}} = 203 - 193 = 10.0\ \text{kJ mol}^{-1}
$$

**In electronvolts that is $203/96.485 = 2.10$ eV, so $K_{\text{max}} = 2.10 - 2.00 = 0.10$ eV.**
The stopping potential would be $V_0 = K_{\text{max}}/e = 0.10$ V.

**Notice what the answer does and does not depend on.** Turn the lamp
up to twice the brightness and nothing in that answer changes: same
maximum kinetic energy, twice as many electrons per second.

## Your turn

**Why does a dim light of high frequency eject electrons when a bright
light of low frequency does not?** The frequency sets the energy of each
photon, and only a photon above the threshold frequency carries enough to
free an electron. Brightness only adds photons of the same insufficient
energy.

**What is the work function of a metal?** The minimum energy required to
remove an electron from the surface of the material, written $W$ or
$\Phi$.

**A photoelectric experiment uses light of 400 nm on a metal with a work
function of 2.00 eV. Will electrons be emitted?** A 400 nm photon carries
$1240/400 = 3.10$ eV, which exceeds 2.00 eV, so yes.

**What happens to the stopping potential if you double the frequency of
the light?** It more than doubles. The stopping potential is
$V_0 = (h\nu - W)/e$, so doubling $\nu$ doubles the $h\nu$ part while
the work function $W$ stays the same.

**Why does the photoelectric effect rule out a purely classical
description of light?** Classical theory says energy accumulates
continuously, so a weak beam given long enough should work. It does not.

## What to take away

Light is delivered as photons, each carrying energy $h\nu$, and an
electron absorbs one photon whole or not at all. The photoelectric effect
shows this because the energy of the ejected electrons depends on the
frequency of the light and not on its brightness: brightness sets how many
electrons leave, and frequency sets how fast they are going. Every
atom-level idea that follows is built on that.
