---
title: "Conductors, Capacitors and Stored Energy"
level: 5
subject: physics
unit: "B"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Inside a metal there's no electric field, however strong it is outside. And two metal plates with nothing between them can store the flash of a camera."
---
In 1746, in front of the King of France, the Abbé Nollet had 180 soldiers of the guard join hands in a circle. The first one held a glass jar that was coated with metal inside and outside, and the last one touched the wire that stuck out of it. All of them jumped into the air at the same instant. The king was delighted. Nollet repeated it with a line of monks almost two kilometers long. In the jar there was nothing but water. What had been waiting in there?

## What happens in a metal?

In a conductor, some of the electrons can move freely. Suppose that there were an electric field inside it. It would push them, they'd move, and they'd pile up on one side until their own field canceled the first one. This takes less than a billionth of a second. So when everything is at rest:

- **Inside, the field is zero.** Everywhere, also in a hollow space in the metal.
- **The whole conductor has the same potential**, since no work is needed to move a charge in it.
- **The extra charge sits on the surface.** You can prove it with Gauss's law: for any closed surface inside the metal, the flux is zero, so there's no net charge in there.
- **Outside, the field is perpendicular to the surface**, with the value $E = \frac{\sigma}{\varepsilon_0}$, where $\sigma$ is the charge per square meter.

That's why you're safe in a car during a thunderstorm, and why your phone goes silent in an elevator. A closed metal box keeps out every field. It's called a **Faraday cage**.

![A metal ball in a uniform field. Negative charges have gathered on the left and positive ones on the right, the field lines end and begin at right angles to its surface, and inside there are none.](/figures/metal-in-field.svg)

On a pointed conductor, the charge crowds together at the tip, and the field there gets so strong that the air begins to conduct. A lightning rod works with that.

## Two plates

Bring two metal plates close to each other and move the charge $Q$ from one to the other. Between them is a uniform field, and so there's a voltage. Twice the charge makes twice the field and twice the voltage. The ratio is always the same and belongs to the device:

$$
C = \frac{Q}{V}
$$

One farad is huge. In practice you meet microfarads and picofarads. How much is it for two plates? With $E = \frac{Q}{\varepsilon_0A}$ and $V = Ed$:

$$
C = \varepsilon_r\varepsilon_0\,\frac{A}{d}
$$

A large area and a small gap. And if you push glass or plastic in between, its molecules turn a little in the field and weaken it, so the same voltage holds more charge. The factor $\varepsilon_r$ is about 5 for glass. Nollet's jar was nothing else: two layers of metal with glass between them.

**Example 1.** Two plates of 200 cm² are 1.0 mm apart in air, connected to 12 V. $C = \frac{8.85 \times 10^{-12} \times 0.020}{0.0010} = 177$ pF, and $Q = CV = 2.1$ nC. Between the plates, $E = \frac{12}{0.0010} = 12{,}000$ V/m.

## The energy in there

The first bit of charge costs nothing, because there's no voltage yet. The last one has to be pushed against the full voltage. On average it's half, so

$$
U = \tfrac{1}{2}QV = \tfrac{1}{2}CV^2 = \frac{Q^2}{2C}
$$

**Example 2.** A camera flash has a capacitor of 1,000 µF charged to 300 V: $U = \frac{1}{2} \times 10^{-3} \times 9 \times 10^4 = 45$ J. It gives it off in a thousandth of a second. That's a power of 45 kW, out of a device that fits in your pocket. A battery holds a thousand times as much energy, but it can only let it out slowly. A defibrillator does the same thing with about 200 J, and what it starts up again is a heart.

And where is the energy? In the field. Every cubic meter of a field holds $\frac{1}{2}\varepsilon_0E^2$.

## Several capacitors

Side by side, in **parallel**, both have the same voltage, and the charges add up. In **series**, one behind the other, both have the same charge, and the voltages add up:

$$
C_p = C_1 + C_2 \qquad\qquad \frac{1}{C_s} = \frac{1}{C_1} + \frac{1}{C_2}
$$

![On the left two capacitors side by side with the same voltage and different charges. On the right two in a row with the same charge and different voltages.](/figures/capacitor-pairs.svg)

**Example 3.** 3.0 µF and 6.0 µF in series at 90 V: $C_s = 2.0$ µF, $Q = 180$ µC on both, and the voltages are 60 V and 30 V. The **small** one gets the larger share.

## Battery on or battery off?

This is where most mistakes happen. Pull the plates of a charged capacitor apart, to twice the distance. $C$ falls to half. And then?

| | Battery disconnected | Battery connected |
|---|---|---|
| what stays the same | $Q$ | $V$ |
| what changes | $V$ doubles | $Q$ falls to half |
| energy | doubles | falls to half |

On the left, your hands have done the work, because the plates attract each other. On the right, the charge flows back into the battery. First ask what's being held constant, and then choose the form of the energy: $\frac{Q^2}{2C}$ or $\frac{1}{2}CV^2$.

## Your turn

**What's the electric field inside a piece of metal when the charges are at rest?** Zero. The free electrons have moved until they canceled it.

**Where's the extra charge on a conductor?** On its surface, and most densely at the points.

**A capacitor is charged and then disconnected. You push a plate of glass in between. What happens to the voltage?** It falls, because the capacitance grows and the charge stays the same.

**Two capacitors are in series. What's the same for both?** The charge. The voltage is shared, and the smaller one gets more of it.

**You double the voltage of a capacitor. What happens to its energy?** It becomes four times as large.

## What to take away

In a conductor at rest, the field inside is zero, the potential is the same everywhere, and the charge sits on the surface. A capacitor stores a charge $Q = CV$, and for two plates $C = \varepsilon_r\varepsilon_0\frac{A}{d}$. Its energy is $\frac{1}{2}CV^2$. Capacitances add in parallel, and in series their inverses add. When something changes, ask first if the charge or the voltage is held constant.
