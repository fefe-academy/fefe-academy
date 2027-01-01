---
title: "Series Circuits, Step by Step"
level: 2
subject: physics
unit: "E"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One wire, one path, and one broken bulb that switches off all the others. Learn to solve any series circuit, and to know how the battery's volts are shared out."
---
On an old string of holiday lights, one bulb burns out and the whole string goes dark. You then spend the evening changing bulbs one by one until it comes back to life. It isn't bad luck. It's the way they're connected.

## What is a series circuit?

In a **series circuit** the components come one after another, like the cars of a train. There is a single path. Every electron that leaves the battery has to go through the first lamp, the second, the third, and back.

![A battery and three resistors in a single loop. The same current arrow appears in every part, and the three voltages are marked across the resistors.](/figures/series.svg)

From that picture come three rules.

**1. The current is the same everywhere.** Charge doesn't get used up or pile up. What goes into a lamp comes out of it. So an ammeter shows the same before the first lamp, between lamps and after the last.

$$
I = I_1 = I_2 = I_3
$$

**2. The voltages add up to that of the battery.** The battery gives a certain amount of energy to each coulomb, and the components share it.

$$
V = V_1 + V_2 + V_3
$$

**3. The resistances add up.** With more obstacles on the same path, it's harder to get through.

$$
R_{eq} = R_1 + R_2 + R_3
$$

The **equivalent resistance**, $R_{eq}$, is a single resistor that would take the place of all of them, without the battery noticing.

## How do you solve one?

Use the same four steps every time.

**Example.** A 12 V battery feeds three resistors in series: 2 Ω, 4 Ω and 6 Ω. Find the current and the voltage across each.

1. **Equivalent:** $R_{eq} = 2 + 4 + 6 = 12\ \Omega$.
2. **Current:** $I = \frac{V}{R_{eq}} = \frac{12}{12} = 1$ A, the same in all three.
3. **Voltages:** $V_1 = 1 \times 2 = 2$ V, $V_2 = 1 \times 4 = 4$ V, $V_3 = 1 \times 6 = 6$ V.
4. **Check:** $2 + 4 + 6 = 12$ V. It matches the battery.

Never skip step 4. It takes five seconds and catches almost every mistake.

The largest resistor takes the most voltage. That sounds fair: where it's hardest to pass, more energy is spent.

**Example with a hidden resistor.** A 9 V battery feeds two resistors in series. One has 100 Ω and a voltmeter shows 4 V across it. How much is the other?

1. Current in the one you know: $I = \frac{4}{100} = 0.040$ A. It's also the current in the other.
2. Voltage left for the other: $9 - 4 = 5$ V.
3. $R_2 = \frac{5}{0.040} = 125\ \Omega$.

Each quantity was found from the rule that fits it. First look for the component of which you know **two** things. That's where the thread begins.

## What happens when you add a lamp?

The equivalent resistance goes up, so the current goes down, and **all** the lamps become dimmer. With two equal lamps, each gets half of the voltage. With ten, each gets a tenth.

And if one burns out, the path is cut. The current is zero everywhere, and all go dark. A switch does the same on purpose, which is why it always goes in series with what it controls. Fuses too: a thin wire in series that melts if the current gets too large, and saves the rest.

## And batteries in series?

Their voltages add up, if they all point the same way. Two 1.5 V batteries give 3 V, and four give 6 V. If you put one in backward, it subtracts: with four batteries and one turned around, only 3 V are left. Your flashlight will tell you right away.

## Where do people slip?

The most common idea is that the first lamp "uses up" some of the current and leaves less for the second. It doesn't. Two equal lamps in series shine equally, and it makes no difference which of them is closer to the battery. What the lamps use is **energy**, and that shows up as the voltage that each of them takes. The electrons themselves all go around and come back, like the links of a bicycle chain. The chain isn't used up at the rear wheel either.

Another slip is to use the full voltage of the battery in Ohm's law for a single resistor. In $V_1 = I\,R_1$, the voltage is the one between the two ends of that resistor and no other.

## Your turn

**What is the same in all the components of a series circuit?** The current.

**Two resistors of 30 Ω and 70 Ω are in series. What is the equivalent resistance?** $30 + 70 = 100\ \Omega$.

**In that circuit, which resistor takes more voltage?** The 70 Ω one. The same current goes through both, so more resistance means more voltage.

**Why does the whole string go dark when one bulb burns out?** There is only one path, and it's cut. No current can flow.

**What happens to the brightness if you add another lamp in series?** All the lamps become dimmer, because the current is smaller.

## What to take away

In series there is one path. The current is the same in every component, the voltages add up to that of the battery, and the resistances add up. To solve a circuit, find the equivalent resistance, then the current, then each voltage, and check that they add up. If any part breaks, everything stops.
