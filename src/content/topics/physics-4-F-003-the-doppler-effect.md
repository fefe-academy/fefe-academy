---
title: "The Doppler Effect: Sound, Light and Radar"
level: 5
subject: physics
unit: "F"
order: 10
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The siren rises as the fire engine comes and falls as it goes. The sound has not changed; the rate at which the crests reach you has."
---
Why does a passing siren's pitch change? A fire engine comes toward you
and its siren sounds high. It passes you and the pitch drops. An
ambulance coming the other way does exactly the same thing, high as it
approaches and lower as it drives away.

The sound itself has not changed. What has changed is the number of
wave crests reaching your ear per second.

## What is the Doppler effect?

**The Doppler effect is the change in the frequency of a wave in
relation to an observer who is moving relative to the source of the
wave.**

Christian Doppler described it in 1842. He had the direction of the
effect right, and he hoped it would explain why some pairs of stars have
different colors. That part did not work out, because stars move far too
slowly for the effect to change their colors.

The mechanism is worth understanding properly, because it is
simpler than most explanations.

**The mechanism is this: the source emits wave crests at a fixed
rate, and the crests are emitted at regular time intervals. If the
source is moving toward you, it emits each crest from a position
closer to you than the last one, so the crests are spaced more
closely together. You receive more of them per second, and the pitch rises.** If the source is moving away, the crests are
spaced further apart, and the pitch falls.

The important detail is that **the effect happens even if the
source is moving well below the speed of sound.** That surprises
people, because they imagine a wave as a moving thing that gets
stretched. In fact the wave crests are not being stretched in
flight at all; the spacing between them on the wavefront is set by the
emission process.

## What are the Doppler effect formulas?

The standard result, for a source moving at speed $v_s$ and an
observer moving at speed $v_o$, both measured relative to the medium,
with $v$ the speed of sound in that medium:

$$
f' = \frac{v \pm v_o}{v \mp v_s} f
$$

**The signs are where people get confused, so here is the rule.**
The numerator takes $+$ when the observer moves toward the source.
The denominator takes $-$ when the source moves toward the observer.

The special cases are the ones you actually meet.

**For a stationary observer and a moving source:**

$$
f' = \frac{v}{v \mp v_s} f
$$

**For a moving observer and a stationary source:**

$$
f' = \frac{v \pm v_o}{v} f
$$

**For a police radar gun**, the wave reflects off the vehicle and comes
back to where it started, so the shift is doubled:

$$
\Delta f = \frac{2 v_s f}{c}
$$

**A worked example.** Here is the one everybody hears. A
car's horn sounds at 440 Hz, the car is coming toward a stationary observer at 30 m/s, and the speed of sound is 343 m/s.

$$
f' = \frac{v}{v - v_s} f = \frac{343}{343 - 30} \times 440 = \frac{343}{313} \times 440 = 482 \text{ Hz}
$$

**The pitch rises from 440 Hz to 482 Hz**, which is a semitone and a
half, and very easy to hear.

**Now the car passes and recedes:**

$$
f' = \frac{v}{v + v_s} f = \frac{343}{373} \times 440 = 405 \text{ Hz}
$$

**The pitch drops to 405 Hz as it goes away.** Measured from the true
440 Hz, the rise of 42 Hz on the way in is a little bigger than the fall
of 35 Hz on the way out. The car's speed is subtracted from the speed of
sound in the first case and added to it in the second, and dividing by
the smaller number makes the bigger change.

**A second worked example.** The police radar. A police
radar operates at 24.15 GHz in the K band, and it detects a vehicle
traveling at 30 m/s. The Doppler shift is:

$$
\Delta f = \frac{2 v_s f}{c} = \frac{2 \times 30 \times 24.15 \times 10^9}{2.998 \times 10^8} = 4830 \text{ Hz}
$$

**That is 4.83 kHz**, a tone you could hear if you played it through a
loudspeaker. It is a tiny change beside 24 billion hertz, and the radar
measures it by mixing the echo with the wave it sent out. The speed
follows from the shift.

## How does the Doppler effect work for light?

For light the story changes in an important way, because light does
not need a medium, and so there is nothing to measure the speeds
against. That means the relativistic formula has to be used.

**For light the relativistic Doppler shift for a source receding at
fraction $\beta = v/c$ is:**

$$
\frac{f'}{f} = \sqrt{\frac{1 - \beta}{1 + \beta}}
$$

This is the foundation of cosmology. The expansion of the universe
stretches every wavelength in the light from a distant galaxy, and the
further away the galaxy, the larger the stretch. Comparing the stretch
with the distance is how the Hubble constant is measured.

**A worked example.** A galaxy is receding at 3.00 × 10⁵ m/s,
which is about 0.001 of the speed of light. A line in its spectrum
at 500.0 nm is observed at:

$$
\lambda' = \lambda \sqrt{\frac{1 + \beta}{1 - \beta}} = 500.0 \times \sqrt{\frac{1.001}{0.999}} = 500.0 \times 1.001 = 500.5 \text{ nm}
$$

**That is a redshift of 0.5 nm.** A good spectrograph can detect it, and
shifts like it are how the expansion was first measured.

In the other direction, **a star swinging past a black hole** can show a
shift of a few percent. The star S2 passes the black hole at the center
of the Milky Way at about 2.5 percent of the speed of light, while it is
still about 1,400 times further out than the event horizon. Following
the orbits of stars like S2 is how astronomers found that the black hole
weighs about four million times as much as the Sun.

## Where does the Doppler effect appear?

The effect is not restricted to sound and light.

**It is the basis of measuring blood flow with ultrasound.** A probe
sends out a pulse and picks up the echo from the moving blood cells, and
the frequency shift tells you whether the blood is flowing toward or
away from the probe, and how fast. That is how doctors measure the flow
in an artery, and how an echocardiogram shows blood moving through your
heart.

The effect is also how a **radar speed gun** works and how a
**Doppler flow meter** measures water velocity in a river. A **satellite navigation system** has to correct for the Doppler shift of its signals. **Bats** use the effect to find insects: the echo from a moving moth comes
back at a shifted frequency, and the shift tells the bat whether the
moth is closing in or moving away.

## Your turn

**A source of sound at 500 Hz moves toward an observer at 25 m/s.
What frequency does the observer hear?** $f' = 343/(343 - 25) \times
500 = 539$ Hz.

**An observer in a car at 25 m/s drives toward a stationary source
sounding at 500 Hz. What is heard?** $f' = (343 + 25)/343 \times 500 =
536$ Hz.

**A source at 600 Hz recedes from a stationary observer at 20 m/s. What
is heard?** $f' = 343/(343 + 20) \times 600 = 567$ Hz.

**A police radar operating at 10.6 GHz detects a car at 25 m/s.
What is the frequency shift?** $\Delta f = 2 \times 25 \times 10.6
\times 10^9 / (2.998 \times 10^8) = 1768$ Hz.

**A car sounds its horn as it drives toward you and then away at the
same speed. Which is bigger, the rise above the true pitch or the fall
below it?** The rise. The car's speed is subtracted from the speed of
sound as it approaches and added to it as it leaves, and dividing by the
smaller number makes the bigger change.

## What to take away

The Doppler effect is a change in the rate at which wave crests reach
the observer, and it happens because a moving source emits each crest
from a different position, which changes how far apart the crests are
when they arrive. For sound the effect is measured against the
medium, giving $f' = vf/(v \mp v_s)$, while for light it must be
measured relativistically, giving the square-root formula. The
same arithmetic runs ultrasound diagnosis, radar speed guns, satellite
navigation and the navigation of bats.
