---
title: "Exponential and Logarithmic Functions"
level: 4
subject: maths
unit: "G"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One grows faster than anything, the other slower than anything, and they are mirror images of each other. Get to know the two, and use them as models."
---
Put a grain of rice in front of you on the table. Every minute, somebody doubles what's there. After ten minutes, you have a handful. After twenty, a big bag of 20 kg. You think that you've still got all the time in the world. After thirty minutes, there are over twenty tons, and you'd better not be sitting at the table anymore. That's what an exponential function is like. It's been doing the same thing all along, and for a while, nobody notices.

## $y = a^x$

![Exponential curves for the bases 2, e and one half, all through the point 0 1. The ones with a base above 1 rise, and the one with one half falls.](/figures/expfamily.svg)

- Domain: all of $\mathbb R$. Range: only positive numbers.
- All of them go through $(0, 1)$ and $(1, a)$.
- $a > 1$: it grows. $0 < a < 1$: it falls.
- Horizontal asymptote: $y = 0$, on one side only.

**Example 1.** $\left(\frac 12\right)^x = 2^{-x}$: the mirror image of $2^x$ at the $y$-axis. So you only need one of them.

**What makes it special:** whenever $x$ goes up by 1, $y$ is **multiplied** by $a$. In a line, something is always added.

| $x$ | 0 | 1 | 2 | 3 | |
| --- | --- | --- | --- | --- | --- |
| $y_1$ | 5 | 8 | 11 | 14 | differences equal: line |
| $y_2$ | 5 | 10 | 20 | 40 | quotients equal: exponential |

**Example 2.** An exponential passes through $(1, 6)$ and $(3, 54)$: $y = C \cdot a^x$: $a^2 = 9$, $a = 3$, $C = 2$: $y = 2 \cdot 3^x$.

## $y = \log_a x$

The mirror image at the diagonal.

- Domain: $x > 0$. Range: all of $\mathbb R$.
- Through $(1, 0)$ and $(a, 1)$.
- Vertical asymptote: $x = 0$.
- It grows without end, but terribly slowly.

![The curve of e to the x and the curve of the natural logarithm, with the diagonal between them. The first shoots up, the second flattens.](/figures/expln.svg)

**Example 3.** How far along do you have to go on graph paper with 1 cm squares until $\log_{10} x$ is 10 cm high? $10^{10}$ cm, a quarter of the way to the Moon. And how far until $10^x$ is that high? 1 cm.

**Example 4.** Domain of $f(x) = \ln(x^2 - 9)$: $x^2 > 9$: $x < -3$ or $x > 3$. Asymptotes at $x = \pm 3$, and there's nothing in between.

**Example 5.** $y = \ln(x - 2) + 1$: 2 to the right, 1 up. Asymptote $x = 2$. Zero: $\ln(x - 2) = -1$: $x = 2 + \frac 1e = 2.37$.

## The race

$$
\ln x \ll x^{0.1} \ll x \ll x^{100} \ll 1.1^x
$$

In the end, every exponential with a base above 1 beats every power.

**Example 6.** $x^{10}$ against $2^x$. At $x = 10$: $10^{10}$ against 1,024. Hopeless? At $x = 60$: $6.0 \cdot 10^{17}$ against $1.15 \cdot 10^{18}$. It's overtaken, and it never looks back.

## Models

$$
N(t) = N_0 \cdot e^{kt} \qquad T_{1/2} = \frac{\ln 2}{|k|}
$$

**Example 7.** A population of 12,000 grows by 3% a year: $N = 12000 \cdot 1.03^t = 12000e^{0.02956t}$. It doubles in $\frac{\ln 2}{\ln 1.03} = 23.4$ years.

**Example 8.** Nothing grows like that forever. When space is limited, you get the **logistic** curve $N = \frac{K}{1 + Ce^{-kt}}$. 800 students, a rumor, and 5 know it at the beginning: $C = 159$. With $k = 1.2$ per hour: after 2 hours $\frac{800}{1 + 159e^{-2.4}} = 52$, after 4 hours 347, after 8 hours 791. It begins like an exponential, and then it runs out of people.

![An S-shaped curve that starts like an exponential, is steepest in the middle and then approaches the ceiling of 800.](/figures/logistic2.svg)

**Example 9.** Logarithms as scales. pH: $-\log[\text{H}^+]$. Lemon juice with pH 2 has $10^{5}$ times as many hydrogen ions as water with 7. Loudness: $L = 10\log\frac{I}{I_0}$: twice the intensity means only $10\log 2 = 3$ dB more. So ten violins don't sound ten times as loud as one, just 10 dB louder.

## Semilog paper

**Example 10.** If you plot $\ln y$ instead of $y$, then $y = Ce^{kx}$ becomes $\ln y = \ln C + kx$: a straight line. Measured: $(0, 50)$, $(2, 33.5)$, $(4, 22.5)$, $(6, 15.1)$: logarithms 3.91, 3.51, 3.11, 2.71. Each step: $-0.40$. So $k = -0.2$ and $y = 50e^{-0.2x}$. That's how scientists recognize an exponential. With your bare eyes, you can only judge straight lines.

**Example 11.** The Earth shakes: each step on the magnitude scale means $10^{1.5} = 31.6$ times as much energy. So an earthquake of 8 has $31.6^2 = 1{,}000$ times the energy of one of 6. On paper, it's only two steps more, and for a city, it's the difference between broken plates and broken houses. Whenever something covers many powers of ten, people use a logarithmic scale, and then they forget what it means.

**Example 12.** Solve $e^x > 100x$ for large $x$: at $x = 6$, $403 < 600$; at $x = 7$, $1{,}097 > 700$. From there on, it's always true. You can't solve this one with a formula, but a table and the knowledge that the exponential wins are enough.

## Your turn

**Through which point do all the curves $y = a^x$ go?** $(0, 1)$.

**What's the domain of $\log_a x$?** $x > 0$.

**How do you recognize exponential growth in a table?** In equal steps, the value's always multiplied by the same number.

**Which wins in the end, $x^{50}$ or $1.01^x$?** $1.01^x$.

**What's the asymptote of $y = e^x + 4$?** $y = 4$.

## What to take away

Exponentials multiply in equal steps, and in the end, they beat every power. Logarithms are their mirror image: defined only for positive numbers, and slower than anything else. On a log scale, exponentials become straight lines.
