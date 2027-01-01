---
title: "Phase, Wave Speed and the Speed of the Particles"
level: 5
subject: physics
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The wave crosses the room while the air hardly moves. Tell the two speeds apart, compare points of a wave by their phase, and never confuse them again."
---
Shout at someone 30 meters away and your voice arrives in less than a tenth of a second. Has the air from your lungs traveled those 30 meters? If it had, a hurricane would leave your mouth each time you spoke. Each bit of air moved back and forth less than a hair's width. A wave has its own speed, what oscillates has another, and they have nothing to do with each other.

## What are the two speeds?

**The speed of the wave**, $v = \lambda f = \frac{\omega}{k}$. It is **constant** in a given medium.

**The speed of the particles**, which is the derivative of $y$ with respect to time, at a fixed $x$:

$$
v_y = \frac{\partial y}{\partial t} = A\omega\cos(\omega t - kx + \varphi_0)
$$

It changes all the time between $+A\omega$ and $-A\omega$. The symbol $\partial$ means a derivative with respect to one variable while you treat the other as a constant.

| | Wave | Particle |
| --- | --- | --- |
| what moves | energy, the shape | matter |
| speed | $\frac{\omega}{k}$, constant | from 0 to $A\omega$ |
| depends on | the medium | amplitude and frequency |
| direction | along $x$ | along $y$ on a rope, along $x$ in sound |

**Problem 1.** $y = 0.02\sin(50t - 10x)$ in SI units. The wave: $v = \frac{50}{10} = 5$ m/s. The particles: $v_{y,\max} = 0.02 \times 50 = 1$ m/s, $a_{\max} = 0.02 \times 2{,}500 = 50$ m/s². At $x = 0.3$ m and $t = 0.1$ s, the phase is $5 - 3 = 2$ rad: $y = 1.82$ cm, $v_y = \cos 2 = -0.42$ m/s. It is above the center and moving down.

**Problem 2. The loud sound.** In a sound of 1,000 Hz at the limit of pain, the air moves with an amplitude of about 11 μm. $v_{\max} = 1.1 \times 10^{-5} \times 2\pi \times 1{,}000 = 0.07$ m/s. The wave travels at 340 m/s, almost 5,000 times faster. In the faintest sound you can hear, the amplitude is a million times smaller, less than the size of an atom.

## What does the phase tell you?

It is the content of the parentheses: $\varphi = \omega t - kx + \varphi_0$. It says at what moment of its cycle each point is.

**Two points at the same instant**, separated by $\Delta x$:

$$
\Delta\varphi = k\,\Delta x = 2\pi\frac{\Delta x}{\lambda}
$$

**One point at two instants**, separated by $\Delta t$:

$$
\Delta\varphi = \omega\,\Delta t = 2\pi\frac{\Delta t}{T}
$$

They are simple proportions. A wavelength is worth $2\pi$, and so is a period.

- **In phase:** $\Delta\varphi = 2\pi n$. The points do the same thing. They are $\lambda, 2\lambda, \ldots$ apart.
- **In opposition:** $\Delta\varphi = (2n + 1)\pi$. When one is up, the other is down. They are $\frac{\lambda}{2}, \frac{3\lambda}{2}, \ldots$ apart.

![A wave with several marked points. Two of them, a wavelength apart, are in phase. Two others, half a wavelength apart, are in opposition.](/figures/phase.svg)

**Problem 3.** A wave of 20 Hz travels at 8 m/s. (a) How far apart are two points with a phase difference of $\frac{\pi}{3}$? (b) What is the phase difference between two points 1 m apart? (c) And of one point in 15 ms?

$\lambda = 0.4$ m, $T = 0.05$ s. (a) $\frac{\lambda}{6} = 6.7$ cm. (b) $2\pi \times 2.5 = 5\pi$: in opposition. (c) $2\pi \times 0.3 = 0.6\pi$, 108°.

**Problem 4. Finding the speed.** Two microphones receive a sound of 850 Hz in phase when they are side by side. As one moves away from the speaker, they are in phase again for the first time at 40 cm. $\lambda = 0.40$ m, and $v = 340$ m/s. You can do this at home with two phones.

### What carries the energy?

Each particle has the energy of an oscillator, $\frac{1}{2}m\omega^2A^2$, and hands it to the next. So the power of a wave goes with $A^2$ and with $f^2$. The matter stays and the energy travels.

**Problem 5. Combine them.** A rope wave has $v_{y,\max} = 6$ m/s, $a_{y,\max} = 900$ m/s² and $\lambda = 80$ cm. Find $\omega$, $A$ and $v$. Divide: $\omega = \frac{900}{6} = 150$ rad/s. $A = \frac{6}{150} = 4$ cm. $v = \lambda\frac{\omega}{2\pi} = 19.1$ m/s.

## Your turn

**How do you find the velocity of a point of a rope from the wave equation?** Take the derivative of $y$ with respect to time, keeping $x$ constant.

**If you double the amplitude of a wave on a rope, how do both speeds change?** The greatest speed of the particles doubles. The speed of the wave doesn't change, since it depends on the medium.

**What does it mean that two points are in opposition of phase?** They are half a wavelength apart, or an odd number of halves, and they always move in opposite ways.

**What phase difference corresponds to a quarter of a wavelength?** A difference of $\frac{\pi}{2}$, because a whole wavelength corresponds to $2\pi$.

**What does a wave carry from one place to another?** Energy and information, but not matter. The particles only oscillate around their places.

## What to take away

The wave travels at $\omega/k$, fixed by the medium. Its particles oscillate with velocities up to $A\omega$, which you get by taking the derivative with respect to time. The phase says at what moment of the cycle each point is: a wavelength or a period is worth $2\pi$. Points in phase are whole wavelengths apart, and those in opposition an odd number of halves. A wave carries energy, proportional to the square of the amplitude, and leaves the matter where it was.
