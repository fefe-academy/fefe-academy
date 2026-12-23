---
title: "Loudness, Decibels and Hearing"
level: 2
subject: physics
unit: "A"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Why the loudest sound you can bear and the quietest sound you can hear are a million million times apart."
---
Why is sound measured in decibels? The faintest sound a healthy ear can detect and the loudest it can bear are separated by a factor of a million million.

That is not a curiosity about biology. It is why sound is measured in
decibels.

This lesson is about how loudness is measured and how the ear works.

## What is the problem with ordinary numbers?

The problem is worth understanding, because it drives everything
else.

**Sound intensity is the power carried per unit area by the sound wave,
measured in watts per square meter.**

**Intensity is not what people mean by "loud".** What people mean by
loud is closer to how much the sound *feels*, and the ear's response is
not linear.

**The quietest sound a healthy young adult can detect is about
$I_0 = 10^{-12}$ W/m²** — the threshold of hearing, corresponding to a
pressure of 20 micropascals.

**The loudest sound it can bear is about 1 W/m²** — a million million
times more intense.

**A range of twelve powers of ten is awkward to put on one scale.** That
is what the decibel is for.

## What is the decibel and what does it measure?

**The intensity level of a sound, measured in decibels, is:**

$$
\beta = 10 \log_{10}\left(\frac{I}{I_0}\right)
$$

where $I_0 = 10^{-12}$ W/m².

**This gives the numbers we actually use:**

- **The threshold of hearing** is 0 dB. That is the definition of 0 dB:
  the intensity $I_0$ that is just detectable.
- **A whisper** is about 30 dB.
- **Normal conversation** is about 60 dB.
- **A busy street** is about 80 dB.
- **A jet engine at close range** is about 140 dB.

**The crucial thing: a 10 dB increase is a tenfold increase in
intensity, not a tenfold increase in loudness.** The scale is
logarithmic.

**60 dB is not twice as loud as 30 dB.** It is **a thousand times** the
intensity. Loudness rises much more slowly than intensity: as a rough
guide, each extra 10 dB sounds about twice as loud, so 60 dB sounds
about eight times as loud as 30 dB.

## How does the decibel scale relate to hearing damage?

**Because the scale is logarithmic, a 10 dB rise is a tenfold increase in
energy, and the ear's tolerance for that is limited.**

**The danger is that the ear's threshold of pain sits only about
120 dB above the threshold of hearing** — a factor of a million million
in intensity.

**Sound above about 85 dB over prolonged periods causes damage.** **The
damage is cumulative and permanent.** The tiny hair cells in the cochlea
that detect the vibration do not grow back.

**This is why there are limits on noise at work.** Many of them halve
the allowed time for every extra 3 dB, because the energy is arriving
twice as fast.

**There is one more thing worth knowing: the hearing threshold rises
with age, and it rises faster in people who have had more noise
exposure.** The highest notes go first, so a high-pitched whine that a
young person hears clearly can be completely silent to someone older.

## How do you convert decibels back to watts?

**The equation can be turned around, because a level in decibels is
only useful if you can get back to the intensity:**

$$
I = I_0 \times 10^{\beta / 10}
$$

**A concrete drill measured at 102 dB makes the point.**

*Step one, find the question:* the intensity of that drill, in watts per
square meter.

*Step two, the givens:* $\beta = 102$ dB, and $I_0 = 10^{-12}$ W/m².

*Step three, the equation:* $I = I_0 \times 10^{\beta/10}$.

*Step four, the arithmetic:* $10^{10.2} = 1.58 \times 10^{10}$.
$I = 10^{-12} \times 1.58 \times 10^{10} = 0.0158$ W/m².

*Step five, the check:* 100 dB would be exactly 0.01 W/m² and 110 dB
exactly 0.1 W/m², so 102 dB has to land just above 0.01, and 0.0158
does. 85 dB is 0.00032 W/m², so this drill is about 50 times more
intense than the level at which damage begins.

## What can the decibel not tell you?

**A level in decibels says nothing about how long you stood in it.**
That is the whole reason the exposure limits are written as times and
not as levels. 17 dB above the 85 dB limit is about 50 times the energy
arriving per second, so the eight hours that are allowed at 85 dB have
to shrink by that same factor at 102 dB, to about ten minutes.

## What is the loudness level?

There is a second, different scale, for a reason.

**Loudness level is a measure of the perceived loudness of a sound, and
it is not the same as the intensity level.**

**The reason is that the ear is far more sensitive to some
frequencies than others.** A sound at 1000 Hz at 40 dB sounds much
louder than a sound at 100 Hz at 40 dB, because the ear's sensitivity
peaks in the middle of the range.

**The loudness level weights the measurement by the frequency, and it is
given in phons.** A sound has a loudness level of 40 phons when it
sounds exactly as loud as a 40 dB tone at 1000 Hz.

**This is why the "loudness" button on a stereo is not the same as the
volume knob.** The volume changes the actual intensity. The loudness
button boosts the lowest and highest notes, which the ear picks up
poorly when a sound is quiet, so the music still sounds balanced at a
low setting.

## What are pitch, loudness and timbre?

There are three attributes of a sound, and they are worth keeping
apart.

**Pitch** is the auditory attribute that allows sounds to be ordered on a
scale from low to high. **Since pitch is such a close proxy for
frequency, it is almost entirely determined by how quickly the sound wave
is making the air vibrate, and has almost nothing to do with the
intensity or amplitude of the wave.** "High" pitch means very rapid
oscillation, and "low" pitch corresponds to slower oscillation.

**Loudness** is the perception of the intensity.

**Timbre** is what is left over: **why a violin and a flute playing the
same note sound different.** It comes from the harmonic content — the
mixture of frequencies present. **A flute playing a note is close to a
pure tone; a violin playing the same note has a rich set of overtones**,
and the ear reads that mixture as the instrument's identity.

**That is why two notes at the same pitch and the same loudness can
still sound completely different**, and why a synthesizer has to
reproduce the overtones rather than just the fundamental to sound like a
real instrument.

## Your turn

**What is the intensity level of a sound whose intensity is
$10^{-6}$ W/m²?** $10\log_{10}(10^{-6}/10^{-12}) = 10\log_{10}(10^6) =
60$ dB.

**A sound is 90 dB. What is its intensity?** $I = I_0 \times
10^{90/10} = 10^{-12} \times 10^9 = 10^{-3}$ W/m².

**How much more intense is 70 dB than 40 dB?** $10^{(70-40)/10} =
10^3$ — a thousand times.

**Why do a violin and a flute playing the same note sound different?**
Different harmonic content. The flute is close to a pure tone, the
violin has a rich set of overtones, and the ear reads that mixture as
the timbre.

**How much more intense is 120 dB than 110 dB, and is 110 dB safe?** Ten
times more intense, because the scale is logarithmic. 110 dB is not safe
either. Long exposure to anything above about 85 dB does damage, which
is well below the pain threshold.

## What to take away

Intensity runs over twelve orders of magnitude across the range of
hearing, so it is measured on a logarithmic scale: the decibel level is
$10\log_{10}(I/I_0)$, with the threshold of hearing at 0 dB. A 10 dB
rise is a tenfold rise in intensity. Long exposure above about 85 dB
does permanent damage, because the cells that detect sound do not grow
back. Loudness, pitch and timbre are three separate things you hear in
every note.
