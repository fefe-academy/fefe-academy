---
title: "Black-Body Radiation and Planck's Idea"
level: 5
subject: physics
unit: "I"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Heat a piece of iron and it glows red, then orange, then white. Explaining those colors broke classical physics, and one desperate formula started the quantum age."
---
Put your hand near a hot stove. It may still look black, but you feel its heat on your skin. Leave it on and it begins to glow a dull red. A blacksmith reads the temperature of iron by its color. By 1900 physicists could measure that light very well, and their best theory gave a ridiculous answer: any warm object, even your breakfast, should send out an infinite amount of energy. Something basic was wrong.

## What is a black body?

Every body with a temperature emits electromagnetic waves. A **black body** is one that absorbs all the light that reaches it. If it is hot, it is also the best emitter, and its light depends only on its **temperature**, not on the material. A small hole in a closed oven behaves like one, and stars come close.

The curve of its emission has a peak. When the temperature rises, two things happen.

**1. Much more energy.** The power for each square meter grows with the **fourth** power of the temperature:

$$
\frac{P}{A} = \sigma T^4 \qquad \sigma = 5.67 \times 10^{-8} \text{ W}/(\text{m}^2\cdot\text{K}^4)
$$

**2. The peak moves** toward shorter wavelengths:

$$
\lambda_{\max}T = 2.90 \times 10^{-3} \text{ m}\cdot\text{K}
$$

![Three curves of emitted intensity against wavelength for 3,000, 4,500 and 6,000 kelvins. The hotter one is higher and its peak lies at a shorter wavelength.](/figures/blackbody.svg)

**Problem 1.** The Sun has its peak at 502 nm. What is the temperature of its surface, and how much power does it emit? Its radius is $6.96 \times 10^8$ m.

$T = \frac{2.90 \times 10^{-3}}{5.02 \times 10^{-7}} = 5{,}780$ K. $P = \sigma T^4 \cdot 4\pi R^2 = 5.67 \times 10^{-8} \times 1.116 \times 10^{15} \times 6.09 \times 10^{18} = 3.85 \times 10^{26}$ W. In a millionth of a second, it gives about as much as humanity uses in weeks.

**Problem 2.** And you, at 33 °C on your skin? $\lambda_{\max} = \frac{2.90 \times 10^{-3}}{306} = 9.5$ μm, infrared. A thermal camera sees it. Your 1.8 m² emit $5.67 \times 10^{-8} \times 306^4 \times 1.8 = 895$ W. You don't freeze because the walls, at 20 °C, send you back 752 W. The net loss is about 140 W.

**Two stars.** A red one has 3,500 K and a blue one 14,000 K. The blue is 4 times hotter, so each square meter shines $4^4 = 256$ times more, and its peak is at a wavelength 4 times shorter.

## What went wrong with the theory?

The waves inside a hot oven were thought of as strings that vibrate, each with the same average energy. That was right for everything else. But there are more and more ways of vibrating as the wavelength gets shorter, without end. The sum is **infinite**. The theory agreed with the experiment at long wavelengths and went off to infinity in the ultraviolet. It was later called the **ultraviolet catastrophe**.

## What did Planck do?

In December 1900 Max Planck found a formula that fitted all the data. To derive it, he had to accept something strange that he called an act of desperation. The oscillators in the walls can't have any energy. They can only exchange it in packets of size

$$
E = hf \qquad h = 6.63 \times 10^{-34} \text{ J}\cdot\text{s}
$$

$h$ is **Planck's constant**. The energy goes up in steps, like a staircase, and not along a ramp. A packet is a **quantum**.

Why does that stop the catastrophe? A high frequency needs a **large** packet. At a given temperature, the energy available is about $k_BT$, with $k_B = 1.38 \times 10^{-23}$ J/K. If $hf$ is much greater than that, almost no oscillator can pay for even one packet. So the ultraviolet stays dark. It is as if a shop only sold cars, and everybody had 20 dollars in their pocket.

**Problem 3.** At 5,780 K, $k_BT = 8.0 \times 10^{-20}$ J = 0.50 eV. Compare it with a quantum of (a) red light of 700 nm, (b) ultraviolet of 100 nm.

$E = \frac{1{,}240}{\lambda}$ in eV with $\lambda$ in nm. (a) 1.77 eV, 3.6 times $k_BT$: there are some. (b) 12.4 eV, 25 times: the factor $e^{-25}$ is about $10^{-11}$. Almost none.

### Why don't we notice the steps?

They are tiny. A swing of 20 kg with $f = 0.5$ Hz has packets of $3.3 \times 10^{-34}$ J, and its energy may be 40 J. It has about $10^{35}$ steps. You can't see such a staircase from your size.

**Problem 4. A lamp.** A 5 W red laser pointer would be dangerous, and common ones have 1 mW. How many quanta of 650 nm does it send out per second? $E = \frac{6.63 \times 10^{-34} \times 3 \times 10^8}{6.5 \times 10^{-7}} = 3.06 \times 10^{-19}$ J. $\frac{10^{-3}}{3.06 \times 10^{-19}} = 3.3 \times 10^{15}$. The rain of light is so thick that it looks like a continuous stream.

Planck himself hoped that the packets were just a mathematical trick. Five years later, Einstein took them seriously, and said that light itself is made of them.

## Your turn

**What does the light of a black body depend on?** Only on its temperature, not on the material or the shape it has.

**What happens to the color of a body as it gets hotter?** Its peak moves to shorter wavelengths: from infrared to red, then to white and even bluish.

**By how much does the emitted power grow if the absolute temperature doubles?** It is multiplied by 16, because it depends on the fourth power of $T$.

**What was Planck's new idea?** That energy is exchanged in packets, or quanta, of size $E = hf$, and not in any amount.

**Why does a warm body emit so little ultraviolet light?** A quantum of high frequency needs much more energy than the thermal energy available, so almost none are produced.

## What to take away

A hot body emits light that depends on its temperature: $\sigma T^4$ for each square meter, with a peak at $\lambda_{\max} = 2.90 \times 10^{-3}/T$. Classical physics predicted an infinite energy at short wavelengths. Planck solved it in 1900 by supposing that energy is exchanged in quanta $E = hf$. High frequencies need large packets that heat can hardly pay for. With that constant, $h$, quantum physics began.
