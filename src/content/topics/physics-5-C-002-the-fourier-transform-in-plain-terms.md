---
title: "The Fourier Transform in Plain Terms"
level: 5
subject: physics
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The mathematical prism that takes a chord apart into its pitches, and turns a stubborn integral into a multiplication."
---
How does your ear take a chord apart into its notes? Every musical chord played on a piano is a mixture of frequencies, and your ear takes that mixture apart without being told how. The mathematics that describes the taking-apart is the Fourier transform, and it is the same tool that lets a radio engineer find one station in a crowded band and that lets a chemist identify a molecule from the light it emits.

The transform was invented to solve a practical problem. In 1822
Joseph Fourier claimed that any function, whether continuous or
discontinuous, can be expanded into a series of sines. The claim was
scoffed at by the mathematicians of his day, and he was right.

## What is the Fourier transform?

**The Fourier transform is an integral transform that takes a function as
input and outputs another function describing the extent to which various
frequencies are present in the original function.**

The analogy is the one that makes it obvious. A chord is a sum of
pitches, and a prism is a device that takes white light apart into
wavelengths, and the Fourier transform is a mathematical prism. The
output is a complex-valued function of frequency, and the output is
sometimes called the frequency domain representation of the original
function.

For a periodic function the equivalent operation is the Fourier series,
which writes the function as a sum of sines and cosines at integer
multiples of a fundamental frequency. For a function on the real line
the transform is the continuous limit of that.

The formal definition, for a function $f(x)$, is

$$
\hat{f}(\xi) = \int_{-\infty}^{\infty} f(x) e^{-2\pi i \xi x} dx
$$

The inversion, which puts the original function back, is

$$
f(x) = \int_{-\infty}^{\infty} \hat{f}(\xi) e^{2\pi i \xi x} d\xi
$$

The two together say that every function can be reconstructed exactly
from its components, provided the transform converges.

## Why is the Fourier transform useful?

The reason engineers love it is that arithmetic in one domain becomes
something different in the other.

**The convolution theorem says that the Fourier transform of the
convolution of two functions is the product of their transforms.** The
convolution is defined by

$$
(f * g)(x) = \int_{-\infty}^{\infty} f(y) g(x-y) dy
$$

In signal processing this is the key. Convolution in the time
domain becomes ordinary multiplication in the frequency domain, and
multiplication in the time domain becomes convolution in the frequency
domain. In a linear time-invariant system, the transform of the
impulse response is the frequency response, and the output spectrum is the
input spectrum multiplied by the response spectrum.

Differentiation has a matching rule. Differentiation in the time
domain corresponds to multiplication by the frequency, so some differential
equations are far easier to solve after transforming them.

There is an energy statement as well. The Plancherel theorem says

$$
\int |f(x)|^2 dx = \int |\hat{f}(\xi)|^2 d\xi
$$

In the sciences that has a plain meaning: the Fourier transform
preserves the energy of the original quantity.

## How do you calculate the spectrum of a pulse?

Take the simplest possible signal, a rectangular pulse of height 1 and
width $\tau$, so that $f(x) = 1$ for $|x| < \tau/2$ and zero elsewhere.

Its transform is

$$
\hat{f}(\xi) = \int_{-\tau/2}^{\tau/2} e^{-2\pi i \xi x} dx = \frac{\sin(\pi \xi \tau)}{\pi \xi}
$$

That has the recognizable shape of the sinc function, and its zeros
fall at $\xi = 1/\tau$, $2/\tau$, $3/\tau$, and so on.

### What do the numbers say about pulse width?

For a pulse of width 1 millisecond, the first zero in the spectrum is
at

$$
\xi = \frac{1}{\tau} = \frac{1}{1.0\times10^{-3}} = 1000 \text{ Hz}
$$

That means the pulse carries essentially no energy above about 1 kHz.
A 10 ms pulse has its first zero at 100 Hz, and a 1 microsecond pulse
has it at 1 MHz.

This is the practical heart of the whole subject. A short pulse
needs a wide bandwidth, and a wide bandwidth is what lets a system carry
a lot of information, and it is also what limits how fast a signal can
change.

### Does the Fourier transform preserve energy?

A rectangular pulse of height 1 and width $\tau$ has energy
$\int |f|^2 dx = \tau$. Parseval says the same number must come out of
the frequency side:

$$
\int_{-\infty}^{\infty} \left(\frac{\sin(\pi\xi\tau)}{\pi\xi}\right)^2 d\xi = \tau
$$

That identity is a standard result, and it is the conservation of
energy written in two languages.

## Where is the uncertainty principle hiding inside?

There is a deep reason the transform is so powerful, and it is a limit
rather than a formula.

**The uncertainty principle says that the more concentrated $f(x)$ is, the
more spread out its Fourier transform must be, and it is not possible to
arbitrarily concentrate both a function and its transform.**

In the formal version, with $f$ normalized and $D_0(f)$ the
dispersion of $|f|^2$ about zero,

$$
D_0(f) D_0(\hat{f}) \geq \frac{1}{16\pi^2}
$$

Equality holds only for a Gaussian, whose transform is also a
Gaussian.

In quantum mechanics the momentum and position wave functions are
Fourier transform pairs, up to a factor of the Planck constant. With
that constant taken into account, the same inequality becomes the
Heisenberg uncertainty principle. It is the same statement: sharp
position means broad momentum, always.

## What is the discrete version of the Fourier transform?

Real data does not come as continuous functions. A sampled signal
of $N$ points has a discrete Fourier transform, computed by the fast
Fourier transform algorithm, which reduces the cost from $N^2$ to
$N\log N$ and made real-time spectral analysis practical.

The same idea, applied to a table of numbers rather than a signal,
became the discrete Fourier transform of 1965, and it is the algorithm
behind almost every audio file, every digital photograph and every
compressed video you have ever played.

## Your turn

**A pulse of width 0.5 ms is sent down a line. What is the frequency
of the first zero in its spectrum?** $\xi = 1/\tau = 1/(0.5\times10^{-3})
= 2000$ Hz.

**Why does narrowing a pulse in space widen it in frequency?** Because
the transform of a narrow function is a wide one, which is the
uncertainty principle in its mathematical form.

**What does the convolution theorem say in plain words?** That
smoothing two signals together is the same as multiplying their spectra.

**A signal has a rectangular spectrum of width 10 kHz. What does that
tell you about the pulse?** Its first spectral zero is at 10 kHz, so the
pulse lasts on the order of $1/10{,}000$ s, that is 0.1 ms.

**Why is the Gaussian special in all this?** It is the only shape whose
transform is the same shape, and it is the case in which the uncertainty
bound is reached exactly.

## What to take away

The Fourier transform decomposes any signal into its frequencies, and it
turns convolution into multiplication and differentiation into a simple
factor. Its properties encode conservation of energy and the uncertainty
principle in the same package. The discrete version, computed with
the fast Fourier transform, is what every piece of digital audio and
image processing actually runs on.