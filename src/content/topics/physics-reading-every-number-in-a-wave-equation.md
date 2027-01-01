---
title: "Reading Every Number in a Wave Equation"
level: 5
subject: physics
unit: "F"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One line of symbols holds the amplitude, the period, the wavelength, the speed and the direction. Learn to read it and to write your own."
---
Shake the end of a long rope once. A hump leaves your hand and travels to the other end, but the rope doesn't go anywhere. Each piece only goes up and down. How do you describe with an equation something that travels when nothing travels? The answer has two variables, the place and the time, and once you know how to read it, a single line tells you all about the wave.

## What does the equation look like?

$$
y(x, t) = A\sin(\omega t - kx + \varphi_0)
$$

| Symbol | Name | Relation | Unit |
| --- | --- | --- | --- |
| $A$ | amplitude | greatest value of $y$ | that of $y$ |
| $\omega$ | angular frequency | $\omega = \frac{2\pi}{T} = 2\pi f$ | rad/s |
| $k$ | wavenumber | $k = \frac{2\pi}{\lambda}$ | rad/m |
| $\varphi_0$ | initial phase | from $y(0, 0)$ | rad |

The **period** $T$ is the time after which each point repeats its motion. The **wavelength** $\lambda$ is the distance between two neighboring points that do the same thing at the same time.

They play the same part, one in time and the other in space. $\omega$ is to $T$ what $k$ is to $\lambda$.

## How fast does it travel?

In a time $T$ the wave advances a distance $\lambda$:

$$
v = \frac{\lambda}{T} = \lambda f = \frac{\omega}{k}
$$

The speed depends on the **medium**. The frequency is decided by the **source**. The wavelength adapts. If the wave passes to another medium, $f$ stays the same, and $v$ and $\lambda$ change together.

## In which direction does it go?

Look at the signs of the terms with $t$ and with $x$.

- **Different** signs ($\omega t - kx$ or $kx - \omega t$): toward $+x$.
- **Equal** signs ($\omega t + kx$): toward $-x$.

Why? To follow a crest, the phase must stay constant. In $\omega t - kx$, if $t$ grows, $x$ must grow too.

![Two graphs of the same wave. In the first, y against x at one instant, the distance between crests is the wavelength. In the second, y against t at one place, it is the period.](/figures/wave-two-graphs.svg)

**Problem 1. Read.** $y = 0.04\sin(20\pi t + 5\pi x)$ in SI units.

$A = 4$ cm. $\omega = 20\pi$: $f = 10$ Hz, $T = 0.1$ s. $k = 5\pi$: $\lambda = 0.4$ m. $v = \frac{20\pi}{5\pi} = 4$ m/s, toward **negative** $x$.

**Problem 2. The other form.** $y = 5\sin 2\pi\left(\frac{t}{0.2} - \frac{x}{3}\right)$ cm. Written this way, you read directly $T = 0.2$ s and $\lambda = 3$ m. $v = 15$ m/s.

### How do you compare a wave written with a cosine?

$\cos\alpha = \sin\left(\alpha + \frac{\pi}{2}\right)$. Nothing changes but the initial phase. And $A\sin(kx - \omega t) = A\sin(\omega t - kx + \pi)$.

## How do you write one from the data?

**Problem 3.** A wave moves toward $+x$ on a rope at 12 m/s, with a frequency of 3 Hz and an amplitude of 5 cm. At $t = 0$ the point $x = 0$ is at $y = 2.5$ cm and going **down**. Write its equation.

$\omega = 6\pi$ rad/s. $\lambda = \frac{12}{3} = 4$ m, $k = \frac{\pi}{2}$ rad/m.

Phase: $0.025 = 0.05\sin\varphi_0$ gives $\varphi_0 = \frac{\pi}{6}$ or $\frac{5\pi}{6}$. The velocity of the point is $A\omega\cos\varphi_0 < 0$, so $\frac{5\pi}{6}$.

$$
y = 0.05\sin\left(6\pi t - \frac{\pi}{2}x + \frac{5\pi}{6}\right) \text{ m}
$$

**Problem 4. From graphs.** In a graph of $y$ against $x$ at a fixed instant, the distance between two crests is 60 cm. In one of $y$ against $t$ at a fixed point, it is 0.15 s. The first is $\lambda$ and the second is $T$: $v = 4$ m/s. Both graphs look like the same curve, so read the label on the horizontal axis before anything else.

**Problem 5. At one point.** In problem 1, what does the point $x = 0.2$ m do? $y = 0.04\sin(20\pi t + \pi) = -0.04\sin(20\pi t)$. A simple harmonic motion. A wave is a line of oscillators, each a little behind its neighbor.

**Problem 6. Changing the medium.** A sound of 440 Hz goes from the air (340 m/s) into water (1,480 m/s). $\lambda$ goes from 0.77 m to 3.36 m. You hear the same note under water, because $f$ hasn't changed.

## Your turn

**What is the difference between the period and the wavelength?** The period is the time that a point takes to repeat its motion. The wavelength is the distance between points that move alike.

**In which direction does $y = 2\sin(3x - 6t)$ travel?** Toward positive $x$, because the terms of $x$ and $t$ have different signs. Its speed is 2 m/s.

**What does the speed of a wave depend on, the source or the medium?** On the medium. The source decides the frequency, and the wavelength adjusts to both.

**In a graph of $y$ against $t$ for one point of a rope, what is the distance between two crests?** The period. To see the wavelength you need a graph of $y$ against $x$.

**What do you need to know to find the initial phase of a wave?** The value of $y$ at the origin at $t = 0$, and whether it is growing or decreasing there.

## What to take away

In $y = A\sin(\omega t \mp kx + \varphi_0)$, $A$ is the amplitude, $\omega$ gives the period, $k$ gives the wavelength, and $\omega/k$ is the speed. Different signs for $x$ and $t$ mean that it moves toward positive $x$. The source fixes the frequency and the medium the speed. To write an equation, find $\omega$ and $k$, choose the sign and calculate the initial phase with the position and the direction of the origin.
