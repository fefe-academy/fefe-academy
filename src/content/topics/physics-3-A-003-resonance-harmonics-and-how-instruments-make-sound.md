---
title: "Resonance, Harmonics and How Instruments Make Sound"
level: 3
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A flute, a violin and a trumpet all make the same note. They get there by completely different routes."
---
Why does timing a push matter? Push a playground swing at the right moment and it goes higher and higher; push it at the wrong moment and you achieve nothing at all.

Nothing about the swing has changed. Only the timing of your push
relative to the swing's own motion.

This lesson is about resonance, about the harmonics that sit on top of
it, and about how three quite different instruments end up playing the
same note.

## What is resonance and how does it work?

**All systems tend to vibrate at a natural frequency depending upon
their structure. When an oscillating force is applied at a resonant
frequency of a dynamic system, the outside vibration will cause the
system to oscillate at a higher amplitude than when the same force is
applied at other, non-resonant frequencies.**

**The mechanism is energy transfer.** **When the driving force is in
step with the motion, it does work at the moment the system is moving
the most, and that work is accumulated as energy in the system.** Push
against the swing at the wrong moment and you do negative work, taking
energy out.

**The natural frequency is not quite the same thing as the
resonant frequency, and the difference is damping.** For a damped
oscillator, the amplitude is maximal at
$\omega_r = \omega_0\sqrt{1 - 2\zeta^2}$, where $\zeta$ is the
damping ratio. **With no damping at all the two frequencies are the
same.**

**The sharpness of the peak has a name.** **The Q factor, or
quality factor, is a dimensionless parameter that describes how
under-damped an oscillator or resonator is, and characterizes the
bandwidth of a resonator relative to its center frequency.** It is
defined as $Q = 2\pi \times$ (maximum energy stored) / (total energy
lost per cycle at resonance). **A high Q means a narrow band of
frequencies that produce a big response.**

## What are standing waves, nodes and antinodes?

**Resonance in the form of standing waves underlies the sound
produced by musical instruments, and it is what a string or a column of
air actually does.**

**When the entire waveform moves in one direction, it is said to be a
traveling wave; by contrast, a pair of identical superimposed periodic
waves traveling in opposite directions makes a standing wave.** In a
standing wave the amplitude of vibration has nulls at some positions
where the wave amplitude appears smaller or even zero.

**Those nulls are the nodes, and the places of maximum amplitude
are the antinodes.** **The locations at which the absolute value of the
amplitude is minimum are called nodes, and the locations where the
absolute value of the amplitude is maximum are called antinodes.**

**A standing wave is not a wave that travels. It is a pattern that
stays put while the medium inside it oscillates in and out.** That is
why the frequency of a standing wave is fixed by the boundary
conditions, and why the pattern of nodes is what you see.

## How do three instruments produce the same note differently?

**Here is where the same physics produces three completely
different sounds.**

**A string fixed at both ends.** **The transverse vibration of a string
is a function of tension and inertia, and is constrained by the length
of the string as the ends are fixed.** This constraint limits the steady
state modes that are possible, and thereby the frequencies. **The
fundamental mode has half a wavelength along the length, so
$f_1 = v/2L$.** **The next mode has a whole wavelength and is called the
second harmonic, at $f_2 = 2f_1$, and the series continues at
$f_n = nf_1$.**

**A column of air open at both ends.** **Standing waves inside such an
open-open tube will be multiples of a half-wavelength.** $f_1 = v/2L$
again, but the note comes from the air, not from a solid.

**A column of air closed at one end.** **The closed end must be a
displacement node, and the open end a displacement antinode, so the
fundamental is a quarter wavelength: $f_1 = v/4L$.** **Here is the
consequence that makes the clarinet sound different from the flute: a
closed pipe supports only the odd harmonics — $f_1, 3f_1, 5f_1$ — and
no even ones.** The missing second harmonic gives a clarinet its
hollow, reedy tone.

**The numbers are checkable.** **A tube of about 40 cm will exhibit
resonances near the following points: for a reed or lip-reed instrument
220 Hz (A3), 660 Hz (E5), 1100 Hz (C#6); for an air-reed instrument
440 Hz (A4), 880 Hz (A5), 1320 Hz (E6).**

**The frequency of a vibrating string is set by its length, its
tension and its mass per unit length — $f_1 = \frac{1}{2L}\sqrt{T/\mu}$
— so a violin changes pitch by pressing the string down against the
fingerboard, which shortens the vibrating length.**

## What is timbre?

**This is where harmonics stop being physics and become music.**

**A harmonic is a sinusoidal wave whose frequency is a positive integer
multiple of the fundamental frequency in a periodic signal.** A note
on a piano and the same note on a violin have the same fundamental but
completely different collections of harmonics above it. **That
collection is the timbre, and it is what lets you tell a flute from a
clarinet playing the same pitch.**

**There is a practical version of this.** **An important difference
between bowing and plucking a string is that in the former the
phenomenon is periodic so that the overtones are kept in a strictly
harmonic relationship to the fundamental.** Pluck a string and you get a
harsh, bright spectrum full of non-harmonic content; bow it and the
overtones settle into exact multiples. **Application of the bow
close to the bridge produces an intense sound that acoustically
emphasizes the upper harmonics.**

## How do you calculate harmonic frequencies?

**A violin string is 0.320 m long, under a tension of 55 N, and has a
linear density of $5.6 \times 10^{-4}$ kg/m. What is its fundamental
frequency?**

**Step one, the wave speed.**


$$
v = \sqrt{\frac{T}{\mu}} = \sqrt{\frac{55}{5.6 \times 10^{-4}}} = \sqrt{98\,214} \approx 313\ \text{m/s}
$$


**Step two, the fundamental.** The string is fixed at both ends, so half
a wavelength fits along it:


$$
f_1 = \frac{v}{2L} = \frac{313}{2 \times 0.320} = \frac{313}{0.640} \approx 489\ \text{Hz}
$$


**Check it.** 489 Hz is close to B4, a semitone above the A above
middle C at 440 Hz, which is roughly where a violin's open A string
sits.

## Your turn

**A closed pipe is 0.50 m long and the speed of sound is 343 m/s.
What is its fundamental?** $f_1 = v/4L = 343/2.0 = 171.5$ Hz.

**Why does a clarinet sound different from a flute at the same
pitch?** A closed pipe supports only odd harmonics, so the missing even
harmonics change the timbre.

**A system has a Q factor of 500. Is it lightly or heavily damped?**
Lightly. A high Q means a low rate of energy loss relative to the
stored energy.

**The driving frequency is 1% above the natural frequency of a
lightly damped oscillator. Will the response be large?** No. The
resonance is narrow, and 1% off the peak the amplitude has fallen well
below its maximum.

**Why does pushing a swing work only if you push in step with it?**
So that your push does positive work at the moment the swing is moving
most, adding energy to the system instead of taking it out.

## What to take away

A system driven at its natural frequency absorbs energy and swings
violently, and how sharply it does so is measured by the Q factor.
Resonance in the form of standing waves is what turns a string or a
column of air into a musical instrument, and the allowed modes are set
by the boundary conditions — half-wavelengths for a string or an open
pipe, quarter-wavelengths for a closed one. The mixture of
harmonics above the fundamental is what makes a flute sound like a flute
and not like a clarinet.
