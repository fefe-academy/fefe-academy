---
title: "What the Resistance of a Wire Depends On"
level: 2
subject: physics
unit: "E"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Long or short, thick or thin, copper or iron: a wire can be a highway or a traffic jam for electrons. See what decides it, and calculate the resistance of any wire."
---
Look at the cord of a lamp and at the cable of an electric oven. The second is much thicker. Nobody makes it thick so that it won't break. If you connected an oven with the cord of the lamp, the cord would melt. But both are made of the same copper. Why does thickness matter so much?

## What is happening inside the wire?

A metal is full of electrons that are free to move. When you connect a battery, they all begin to drift along the wire, and on the way they keep bumping into the atoms. Each bump takes away a little of their energy and makes the atoms shake harder, so the wire warms up. **Resistance** is the result of all those bumps.

With that picture you can guess what matters.

- **Length.** In a wire twice as long there are twice as many bumps. Double the length, and you double the resistance.
- **Thickness.** A thick wire is like a road with many lanes. Double the area of the cross section, and the resistance is halved.
- **Material.** In copper the electrons travel easily. In iron they bump about six times as much.
- **Temperature.** In a hot metal the atoms shake more and get in the way more, so the resistance goes up.

## How do you put it into a formula?

$$
R = \rho\,\frac{L}{A}
$$

- $L$ is the length and $A$ is the area of the cross section.
- $\rho$, the Greek letter rho, is the **resistivity**. It belongs to the material and not to the piece. Every copper wire has the same one.

![A short thick wire and a long thin one, with electrons as dots. The length L and the cross section A are marked.](/figures/wire.svg)

| Material | Resistivity at 20 °C (Ω·m) | Used for |
| --- | --- | --- |
| silver | $1.6 \times 10^{-8}$ | special contacts |
| copper | $1.7 \times 10^{-8}$ | nearly all wiring |
| aluminum | $2.8 \times 10^{-8}$ | long power lines, because it's light |
| iron | $1.0 \times 10^{-7}$ | |
| nichrome | $1.1 \times 10^{-6}$ | toasters, hair dryers |
| glass | more than $10^{10}$ | insulators |

From copper to glass there are more than seventeen zeros. Hardly any other property of matter covers such a range. It's what allows us to keep the current inside a cable with a thin layer of plastic around it.

## How do you use it?

**Example 1.** What is the resistance of 50 m of copper wire with a cross section of 1.5 mm²?

1. Area in square meters: $1.5 \text{ mm}^2 = 1.5 \times 10^{-6}$ m². One meter is 1,000 mm, so one square meter is a million mm².
2. $R = 1.7 \times 10^{-8} \times \frac{50}{1.5 \times 10^{-6}} = 0.57\ \Omega$

It's small compared with any appliance. That's what you want from a cable: to carry the current and not to be noticed.

**Example 2.** The heater of a toaster needs 40 Ω. How much nichrome wire of 0.10 mm² does it take?

$$
L = \frac{R\,A}{\rho} = \frac{40 \times 0.10 \times 10^{-6}}{1.1 \times 10^{-6}} = 3.6 \text{ m}
$$

That's why the wire inside a toaster is wound back and forth. With copper you'd need 235 m.

## What if only the diameter is given?

The area of a circle is $A = \pi r^2$, or $\frac{\pi d^2}{4}$. So if the **diameter** doubles, the area is four times as large, and the resistance drops to a quarter. Read carefully whether a problem talks about diameter or about cross section, because the answers differ by a factor of two.

## Can you reason without the formula?

**Example.** A wire has 12 Ω. You stretch it until it's twice as long. What is its resistance now? The metal is the same, so if the length doubles, the cross section is halved. Twice as long gives $\times 2$, and half as thick gives another $\times 2$. In total, 48 Ω. Many people say 24 and forget that the wire also got thinner.

## Are there wires with no resistance at all?

Yes. In 1911, Heike Kamerlingh Onnes cooled mercury to about 4 degrees above absolute zero, and its resistance disappeared. Not "became small": disappeared. It was a **superconductor**. A current in a superconducting ring can go on for years without a battery. The big magnets in hospital scanners work that way, in a bath of liquid helium.

## Your turn

**You cut a wire in half. What is the resistance of each piece?** Half of the original, because each is half as long.

**What is the difference between resistance and resistivity?** Resistivity belongs to the material. Resistance belongs to one piece, with its length and its thickness.

**Why is the cable of an oven thicker than that of a lamp?** It carries far more current. A larger cross section means less resistance, so the cable doesn't overheat.

**Two wires are equal except that one has three times the diameter. How do their resistances compare?** The thick one has nine times less resistance, because its area is nine times as large.

**Why are the wires of a toaster made of nichrome and not of copper?** Nichrome has a much higher resistivity, so a short wire gives enough resistance to get hot.

## What to take away

The resistance of a wire is $R = \rho\,\frac{L}{A}$. It grows with the length, shrinks with the cross section and depends on the material through the resistivity. Change mm² to m² by multiplying by $10^{-6}$. If the diameter doubles, the resistance drops to a quarter. In metals, heat makes the resistance larger.
