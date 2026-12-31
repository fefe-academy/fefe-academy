---
title: "The Compton Effect, Matter Waves and the Nucleus"
level: 5
subject: physics
unit: "I"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Light scattered off an electron comes out with a longer wavelength, and the amount tells you how much energy the electron took."
---
What did Arthur Compton discover when he fired X-rays at graphite in 1923? He found that the scattered X-rays came out with a longer wavelength than went in, and that the shift depended on the angle of scattering, in exactly the way a collision between two particles would.

That was the second great blow to the wave picture of light.

## What was the Compton scattering experiment?

**Compton scattering is what happens when a high-energy photon bounces
off a charged particle, usually an electron, and hands over some of its
energy.**

The setup is the same shape as the photoelectric experiment, but
with X-rays and a target rather than light and a metal. A narrow
beam of X-rays goes into a target, the scattered X-rays come off at
various angles, and an analyzer measures their wavelengths.

The classical prediction was that scattering would leave the
wavelength unchanged, because a continuous wave spread out by
scattering should keep its frequency. The experiment said otherwise.

**The wavelength shift is:**

$$
\Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta)
$$

where $\theta$ is the scattering angle. The quantity $h/(m_e
c)$ is called the Compton wavelength of the electron, and it has
the value:

$$
\lambda_C = \frac{h}{m_e c} = 2.426 \times 10^{-12} \text{ m}
$$

The shift has two elegant features. **It is zero for forward
scattering**, where $\theta = 0$, which is exactly right. **It is
largest for backscattering**, at $\theta = 180$ degrees, where the
shift is twice the Compton wavelength.

## How do you calculate a Compton scattering example?

Now some numbers. X-rays with a wavelength of 100 pm are
scattered through 90 degrees by free electrons.

**Step one, find the wavelength of the scattered photon.** At 90
degrees, $\cos 90^\circ = 0$, so the shift is one Compton wavelength:

$$
\lambda' = \lambda + \lambda_C = 100 \text{ pm} + 2.426 \text{ pm} = 102.4 \text{ pm}
$$

**Step two, find the photon energy before and after.** 
$E = hc/\lambda$:

$$
E = \frac{6.62607015 \times 10^{-34} \times 2.99792 \times 10^8}{100 \times 10^{-12}} = 1.9864 \times 10^{-15} \text{ J} = 12.3984 \text{ keV}
$$

After:

$$
E' = \frac{6.62607015 \times 10^{-34} \times 2.99792 \times 10^8}{102.426 \times 10^{-12}} = 1.9394 \times 10^{-15} \text{ J} = 12.1047 \text{ keV}
$$

**Step three, find the energy the electron picked up.** Energy is
conserved, so the difference goes into the electron:

$$
K_e = E - E' = 12.3984 - 12.1047 = 0.2937 \text{ keV} \approx 294 \text{ eV}
$$

**That is a check worth doing, because it confirms the picture.**
The electron has picked up the energy the photon lost. It has picked
up momentum too, and the momentum has to balance in all three
directions.

**That is what makes the Compton effect a collision.** Compton had spent
several years trying to explain his results with waves, and they only
made sense once he treated each X-ray photon as a particle that bounces
off an electron.

## What does the Compton shift depend on?

One more fact about the shift is worth having.

**The shift depends on the Compton wavelength of whatever particle you
scatter from, and that scales as $1/m$.** At 90 degrees, an X-ray
scattered by an electron shifts by $2.43$ pm, while the same X-ray
scattered by a proton shifts by only $0.0013$ pm.

Compton saw this in his original experiments. Some of the X-rays came
back with no measurable shift, even at large angles. **Those photons had
scattered off a whole carbon atom instead of one loose electron, and the
atom is about 22,000 times heavier, so its shift is about 22,000 times
smaller.**

## How does relativistic mechanics apply to the nucleus?

The Compton effect is where the quantum theory of light runs directly
into special relativity. A photon has no mass and always travels at the
speed of light, so its energy and momentum are related by:

$$
E = pc
$$

**For a slow particle with mass, the kinetic energy is $p^2/(2m)$
instead.** One relation covers both cases, $E^2 = p^2c^2 + m^2c^4$. Put
the mass at zero and it becomes $E = pc$. At low speed it gives $mc^2$
plus $p^2/(2m)$, where $mc^2$ is the energy the particle has when it is
standing still.

That rest energy, $mc^2$, is what allows the nucleus to be understood
quantitatively.

**Here is the connection.** The binding energy of a nucleus is
the energy needed to pull its nucleons apart, and it comes from the
mass defect. A nucleus has less mass than its separate protons and
neutrons, and that difference, converted by $E = mc^2$, is the binding
energy.

**A worked example.** A helium-4 atom has a mass of $4.002603$ u, a
hydrogen atom $1.007825$ u and a free neutron $1.008665$ u. Two hydrogen
atoms bring two electrons with them, the same number as in the helium
atom, so the electrons cancel out. The mass defect is:

$$
\Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377 \text{ u}
$$

**Converting that to energy**, using 1 u $c^2 = 931.5$ MeV:

$$
E = 0.030377 \times 931.5 = 28.3 \text{ MeV}
$$

**That is the total binding energy of the helium-4 nucleus, and the
binding energy per nucleon is 7.07 MeV.**

Do the same for every nucleus and a curve appears, and it is the most
important curve in nuclear physics. The binding energy per nucleon rises
steeply from light nuclei, peaks at about 8.8 MeV per nucleon around
iron and nickel, and then falls slowly toward heavy nuclei.

**That curve is the whole story of nuclear energy.** Splitting a heavy
nucleus moves its nucleons up toward the peak from one side, and fusing
light nuclei moves them up from the other. Both release energy, and
fusing hydrogen into helium releases several times more per nucleon than
splitting uranium does.

## What does the double-slit experiment show?

The last piece is the experiment that refuses to be classified.

**Thomas Young showed it with light in the early 1800s**, and his
fringes were strong evidence that light is a wave.

**In 1974 Pier Giorgio Merli, Gian Franco Missiroli and Giulio Pozzi did
it in Bologna with single electrons.** They used a fine charged wire
that splits the electron beam in two and brings the halves back
together, which does the job of a pair of slits. Akira Tonomura's group
at Hitachi repeated it in 1989. The electrons land on the screen one dot
at a time, and the dots build up into a fringe pattern.

**In 1991 Carnal and Mlynek did it with helium atoms**, and in 1999 a
team in Vienna sent $C_{60}$ molecules through a fine grating and saw
them interfere too. Measuring which slit the particle went through
destroys the pattern.

## Your turn

**What is the maximum wavelength shift in Compton scattering?**
$2\lambda_C = 4.85$ pm, at 180 degrees.

**X-rays of wavelength 0.0243 nm are scattered at 90 degrees. What
is the scattered wavelength?** $\lambda' = 24.3$ pm $+ 2.426$ pm $= 26.7$
pm.

**Why is the Compton effect evidence that light has momentum?** The
scattered photon has lost energy and momentum, and the electron has
gained exactly that energy and momentum.

**Why does a proton scatter X-rays with a much smaller shift than
an electron does?** The Compton wavelength scales as $1/m$, and a
proton is 1836 times heavier than an electron.

**Electrons are sent through a double slit one at a time. Why do they
still build up an interference pattern?** Each electron is described by
a wavefunction that passes through both slits, and that wavefunction
sets where the dots are likely to land.

## What to take away

The Compton effect is a collision between a photon and an electron, and
the wavelength shift is $\lambda_C(1 - \cos\theta)$, with the Compton
wavelength of the electron equal to 2.426 pm. The rest energy $mc^2$
lets the missing mass of a nucleus be read as its binding energy, and
because the binding energy per nucleon peaks around iron and nickel,
both fission and fusion can release energy. In a double slit, particles
sent one at a time still build up the fringes of a wave.
