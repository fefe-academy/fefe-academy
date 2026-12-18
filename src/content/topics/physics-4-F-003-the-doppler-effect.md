---
title: "The Doppler Effect: Sound, Light and Radar"
level: 4
subject: physics
unit: "F"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The siren rises as the fire engine comes and falls as it goes. The sound has not changed; the rate at which the crests reach you has."
---
Why does a passing siren's pitch change? A fire engine comes toward you and its siren rises in pitch. It passes you and the pitch drops. An ambulance coming the other way drops in pitch as it approaches and rises as it recedes. The sound itself has not changed; what has changed is the number of wave crests reaching your ear per second.

The sound itself has not changed. What has changed is the number of
wave crests reaching your ear per second.

## What is the Doppler effect?

**The Doppler effect is the change in the frequency of a wave in
relation to an observer who is moving relative to the source of the
wave.**

Christian Doppler described it in 1842, and he got the direction
of the effect wrong for light, but he got the basic idea right, and he
got it right for sound.

The mechanism is worth understanding properly, because it is
simpler than most explanations.

**The mechanism is this: the source emits wave crests at a fixed
rate, and the crests are emitted at regular time intervals. If the
source is moving toward you, it emits each crest from a position
closer to you than the last one, so the crests are spaced more
closely together, and you receive more of them per second, and the
pitch rises.** If the source is moving away, the crests are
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


**For the case of a police radar gun**, the wave is reflected off
the vehicle and comes back, and the source and the observer are the
same thing, and the shift is doubled:


$$
\Delta f = \frac{2 v_s f}{c}
$$


**A worked example.** Here is the one everybody hears. A
car's horn sounds at 440 Hz, and the car is coming toward a stationary
observer at 30 m/s, and the speed of sound is 343 m/s.


$$
f' = \frac{v}{v - v_s} f = \frac{343}{343 - 30} \times 440 = \frac{343}{313} \times 440 = 482 \text{ Hz}
$$


**The pitch rises from 440 Hz to 482 Hz**, which is very
noticeably a semitone and a bit.

**Now the car passes and recedes:**


$$
f' = \frac{v}{v + v_s} f = \frac{343}{373} \times 440 = 405 \text{ Hz}
$$


**The pitch drops to 405 Hz as it goes away.** The drop of
77 Hz is bigger than the rise of 42 Hz, and that asymmetry is worth
noticing, because it is a direct consequence of the sound taking time
to travel.

**A second worked example.** The police radar. A police
radar operates at 24.15 GHz in the K band, and it detects a vehicle
traveling at 30 m/s. The Doppler shift is:


$$
\Delta f = \frac{2 v_s f}{c} = \frac{2 \times 30 \times 24.15 \times 10^9}{2.998 \times 10^8} = 4830 \text{ Hz}
$$


**That is 4.83 kHz**, which is what the article on Doppler radar
reported for exactly this case. The shift is a change in
frequency, and the radar computes the speed from it.

## How does the Doppler effect work for light?

For light the story changes in an important way, because light does
not need a medium, and so there is nothing to measure the speeds
against. That means the relativistic formula has to be used.

**For light the relativistic Doppler shift for a source receding at
fraction $\beta = v/c$ is:**


$$
\frac{f'}{f} = \sqrt{\frac{1 - \beta}{1 + \beta}}
$$


This is the foundation of cosmology. The expansion of the
universe stretches every wavelength in the light from a distant galaxy,
and the further away the galaxy, the larger the stretch, and that is
how the Hubble constant is measured.

**A worked example.** A galaxy is receding at 3.00 × 10⁵ m/s,
which is about 0.001 of the speed of light. A line in its spectrum
at 500.0 nm is observed at:


$$
\lambda' = \lambda \sqrt{\frac{1 + \beta}{1 - \beta}} = 500.0 \times \sqrt{\frac{1.001}{0.999}} = 500.0 \times 1.001 = 500.5 \text{ nm}
$$


**That is a redshift of 0.5 nm**, and it is detectable with a good
spectrograph, and it is how the expansion was first measured.

In the other direction, **the blueshift from a star orbiting a
black hole** can reach several percent, because the orbital speeds
near the event horizon approach the speed of light. That is how
the mass of the supermassive black hole at the center of the Milky Way
was measured, from the orbits of stars around it.

## Where does the Doppler effect appear?

The effect is not restricted to sound and light.

**It is the basis of ultrasound diagnosis.** An ultrasound
probe sends out a pulse and receives the echo from the boundary
between tissues, and the frequency shift tells you whether the blood
is flowing toward or away from the probe, and how fast. That is
how Doppler ultrasound measures the flow in a fetal artery, and how
the echocardiogram in your heart works.

The effect is also how a **radar speed gun** works, and how a
**satellite navigation system** corrects for the Doppler shift of its
signals, and how a **doppler ultrasound flow meter** measures water
velocity in a river, and how **bats** find insects: the echo from a
moving moth comes back at a shifted frequency, and the shift tells the
bat whether the moth is closing in or moving away.

## Your turn

**A source of sound at 500 Hz moves toward an observer at 25 m/s.
What frequency does the observer hear?** $f' = 343/(343 - 25) \times
500 = 539$ Hz.

**An observer in a car at 25 m/s drives toward a stationary source
sounding at 500 Hz. What is heard?** $f' = (343 + 25)/343 \times 500 =
536$ Hz.

**A source at 600 Hz recedes from a stationary observer at 20 m/s.
What is heard?** $f' = 343/(343 + 20) \times 600 = 568$ Hz.

**A police radar operating at 10.6 GHz detects a car at 25 m/s.
What is the frequency shift?** $\Delta f = 2 \times 25 \times 10.6
\times 10^9 / 2.998 \times 10^8 = 1768$ Hz.

**Why does the drop in pitch as a car recedes exceed the rise in
pitch as it approaches?** Because the sound takes time to reach you.
During the approach, the crests emitted earlier in the journey are
packed closer together than the emission interval, and during the
recession they are spread further apart than it, and the spreading
wins because of the travel time.

## What to take away

The Doppler effect is a change in the rate at which wave crests reach
the observer, and it happens because a moving source emits each crest
from a different position, which changes how far apart the crests are
when they arrive. For sound the effect is measured against the
medium, giving $f' = vf/(v \mp v_s)$, while for light it must be
measured relativistically, giving the square-root formula. The
same arithmetic runs ultrasound diagnosis, radar speed guns, satellite
navigation and the navigation of bats.
