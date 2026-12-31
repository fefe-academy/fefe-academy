---
title: "Photoelectric Effect Problems"
level: 5
subject: physics
unit: "I"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Light knocks electrons out of a metal, one photon for each electron. Six worked problems with work functions, stopping voltages and the graph that measured Planck's constant."
---
Shine a very bright red lamp on a sheet of zinc all day long. Nothing. Now light it for an instant with a faint ultraviolet one, and electrons jump out at once. If light were only a wave, waiting long enough with a strong lamp would have to work. Einstein explained in 1905 why it doesn't: the electron doesn't add up light. It takes one single packet, and either it is enough or it isn't.

## What is the equation?

A photon of energy $hf$ gives everything to **one** electron. Part is spent on leaving the metal, at least the **work function** $\phi$. The rest is kinetic energy:

$$
hf = \phi + K_{\max}
$$

There is a **threshold frequency** below which nothing leaves, and the wavelength that goes with it:

$$
f_0 = \frac{\phi}{h} \qquad \lambda_0 = \frac{hc}{\phi}
$$

To measure $K_{\max}$, you put a voltage against the electrons until not even the fastest arrives. That is the **stopping voltage**:

$$
eV_s = K_{\max}
$$

If $K_{\max}$ is 1.3 eV, then $V_s$ is 1.3 V.

**A shortcut:** $hc = 1{,}240$ eV·nm. The energy of a photon in eV is $\frac{1{,}240}{\lambda}$, with $\lambda$ in nm.

![A straight line of the maximum kinetic energy against the frequency for two metals. Both lines have the same slope, h, and cut the horizontal axis at different threshold frequencies.](/figures/photoelectric.svg)

## Worked problems

**Problem 1. The basic one.** Light of 300 nm falls on sodium, $\phi = 2.28$ eV. Find $K_{\max}$, the speed of the fastest electrons, the stopping voltage and the threshold wavelength.

$E = \frac{1{,}240}{300} = 4.13$ eV. $K_{\max} = 1.85$ eV $= 2.97 \times 10^{-19}$ J. $v = \sqrt{\frac{2 \times 2.97 \times 10^{-19}}{9.1 \times 10^{-31}}} = 8.1 \times 10^5$ m/s. $V_s = 1.85$ V. $\lambda_0 = \frac{1{,}240}{2.28} = 544$ nm, green. Yellow and red light take nothing out of sodium.

**Problem 2. Does it happen?** Which of these metals emit with violet light of 400 nm: cesium (2.14 eV), calcium (2.87 eV), zinc (4.3 eV)? The photon has 3.10 eV. Cesium and calcium do, with 0.96 and 0.23 eV. Zinc doesn't, not even with a lamp a million times brighter.

**Problem 3. Two colors.** A metal has a stopping voltage of 0.60 V with light of 480 nm, and of 1.52 V with 354 nm. Find $h$ and $\phi$.

$f_1 = 6.25 \times 10^{14}$ Hz, $f_2 = 8.47 \times 10^{14}$ Hz. Subtract the two equations, and $\phi$ goes away:

$$
h = \frac{e(V_2 - V_1)}{f_2 - f_1} = \frac{1.6 \times 10^{-19} \times 0.92}{2.22 \times 10^{14}} = 6.6 \times 10^{-34} \text{ J}\cdot\text{s}
$$

$\phi = \frac{1{,}240}{480} - 0.60 = 1.98$ eV. This is how Millikan measured $h$ in 1916. He had spent ten years trying to prove that Einstein was wrong.

**Problem 4. The graph.** $K_{\max}$ against $f$ is a straight line, $K_{\max} = hf - \phi$. The **slope** is $h$, the same for all metals. It cuts the frequency axis at $f_0$, and the vertical one, if you extend it, at $-\phi$. Two metals give two **parallel** lines.

**Problem 5. Intensity.** Light of 350 nm and 2 mW falls on potassium ($\phi = 2.30$ eV). One photon in every thousand frees an electron. Find the current and $K_{\max}$. What changes if you double the power? And if you halve the wavelength at the same power?

$E = 3.54$ eV $= 5.67 \times 10^{-19}$ J. Photons per second: $\frac{2 \times 10^{-3}}{5.67 \times 10^{-19}} = 3.53 \times 10^{15}$. Electrons: $3.53 \times 10^{12}$. $I = 0.56\ \mu$A. $K_{\max} = 1.24$ eV.

Twice the power: twice the current, the **same** $K_{\max}$. Half the wavelength: each photon has twice the energy, so there are **half** as many photons. If the same fraction works, half the current, and $K_{\max} = 7.09 - 2.30 = 4.79$ eV.

| You increase | Number of electrons | $K_{\max}$ |
| --- | --- | --- |
| the intensity | grows | the same |
| the frequency, with the same number of photons | about the same | grows |

**Problem 6. In a magnetic field.** The fastest electrons of a metal with $\phi = 2.0$ eV, lit with 248 nm, enter perpendicular to a field and draw circles of 1.5 cm. Find $B$. $K_{\max} = 5.0 - 2.0 = 3.0$ eV, $v = 1.03 \times 10^6$ m/s. $B = \frac{mv}{eR} = 3.9 \times 10^{-4}$ T.

## Your turn

**Why doesn't a brighter red lamp free electrons from zinc?** More brightness means more photons, but each one still has too little energy, and an electron takes only one.

**What is the stopping voltage?** The voltage against the electrons that stops even the fastest ones. Times the charge, it equals their greatest kinetic energy.

**What do you get if you double the intensity without changing the frequency?** Twice as many electrons per second, with the same greatest kinetic energy.

**What is the slope of the graph of $K_{\max}$ against the frequency?** Planck's constant, the same for all metals. Only the threshold changes from one to another.

**How can you find Planck's constant from two measurements?** Subtract the equations for two frequencies. The work function disappears, and $h$ is the change of energy over the change of frequency.

## What to take away

One photon gives its energy $hf$ to one electron: $hf = \phi + K_{\max}$. Below the threshold $f_0 = \phi/h$ nothing leaves, however intense the light is. The stopping voltage gives $K_{\max} = eV_s$. The frequency decides the energy of the electrons and the intensity their number. With $hc = 1{,}240$ eV·nm, most problems take three lines. If you have two wavelengths, subtract the equations.
