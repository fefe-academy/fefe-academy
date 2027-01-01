---
title: "Electronics: Diodes, Sensors and Transistors"
level: 2
subject: physics
unit: "E"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A street lamp turns on by itself at dusk, and a phone makes billions of decisions per second. Meet the small parts that let a circuit sense, decide and remember."
---
A hallway light switches on when you walk by. A thermostat starts the heating when it gets cold. A street lamp wakes up at dusk. Nobody presses anything. Somewhere inside each of them a circuit has noticed something and made a decision. How can a piece of wire decide?

## What is the difference between electricity and electronics?

A toaster uses a current to carry **energy**. A phone uses tiny currents to carry **information**. That's electronics: circuits in which one current controls another.

Its parts are made of **semiconductors**, above all silicon. Pure silicon conducts badly. But if you replace about one atom in a million by a different one, it conducts much better, and you can choose whether it does so with extra electrons (**n-type**) or with missing ones, called holes (**p-type**). Put the two types together, and interesting things start to happen.

## What does a diode do?

A **diode** is a one-way street for the current. It's a piece of p-type next to a piece of n-type. The current can go from p to n, if the voltage is above about 0.7 V, and it can't come back.

![Two circuits with a battery, a diode and a lamp. In the first the diode points along the current and the lamp is on. In the second the diode is turned around and the lamp is off.](/figures/diode.svg)

What is it good for? The outlet gives alternating current, and your laptop needs direct current. Four diodes in the charger steer both halves of the wave in the same direction.

An **LED**, a light-emitting diode, gives light when the current goes through it. The color depends on the material. It turns most of the energy into light and not into heat, so it uses about seven times less than an old bulb.

## How does a circuit notice things?

With a **sensor**: a component whose resistance changes with something in the world.

| Component | Reacts to | What happens to its resistance | Used in |
| --- | --- | --- | --- |
| LDR, or photoresistor | light | falls when there is more light | street lamps, cameras |
| NTC thermistor | temperature | falls when it gets hotter | thermometers, ovens |
| variable resistor | your hand | you choose it | volume knobs, joysticks |

Put a sensor in series with an ordinary resistor, and you have a **voltage divider**. The two share the voltage of the battery according to their resistances. When the sensor changes, so does its share.

**Example.** An LDR is in series with a 10 kΩ resistor on 9 V. In daylight it has 1 kΩ and in the dark 80 kΩ. What is the voltage across it in each case?

1. Daylight: $I = \frac{9}{11{,}000} = 0.82$ mA, so $V = 0.82$ V.
2. Dark: $I = \frac{9}{90{,}000} = 0.10$ mA, so $V = 0.10 \times 80 = 8$ V.

Light has become a voltage. Less than a volt means "day" and eight volts mean "night". The circuit has noticed.

## Who makes the decision?

The **transistor**, maybe the most important invention of the last hundred years. It was born in 1947 at Bell Labs. It has three legs: **base**, **collector** and **emitter**. A tiny current into the base opens the way for a large one from the collector to the emitter. It's like a faucet: with one finger you control a strong stream of water.

It can do two jobs.

- **Switch.** No current at the base, no current in the lamp. A small current at the base, and the lamp is on.
- **Amplifier.** The large current follows each small change of the little one. With a typical gain of 100, 0.1 mA at the base controls 10 mA. That's how the weak signal from a microphone moves a loudspeaker.

Join the two ideas. The LDR gives a high voltage at night, that voltage sends a small current into the base, the transistor opens, and the street lamp goes on. At dawn the voltage drops and the lamp goes off. Nobody had to be there.

## And what stores things?

A **capacitor** is made of two metal sheets very close together, with an insulator between them. It fills up with charge and gives it back when needed. It works much faster than a battery, but it holds far less. The flash of a camera charges one for a few seconds and empties it in a thousandth of a second.

## How do you get from there to a phone?

A transistor that is on or off can stand for **1** or **0**. With a few of them you can build a circuit that answers "yes" only if both of its inputs are "yes". With a few dozen you can add two numbers. With billions of them, you have a processor.

They all fit because they're made together on one piece of silicon, the **integrated circuit**, or chip. In 1971 a chip had about 2,300 transistors. Today one for a phone has more than ten billion, on a piece of silicon the size of a fingernail.

## Your turn

**What does a diode do?** It lets the current pass in only one direction.

**What happens to the resistance of an LDR when it gets dark?** It rises a lot.

**What is the base of a transistor for?** A small current there controls a much larger one between the collector and the emitter.

**Why does a laptop charger contain diodes?** They help to turn the alternating current of the outlet into the direct current that the laptop needs.

**How can a transistor represent a 0 or a 1?** By being off or on.

## What to take away

Electronics uses small currents to carry information. A diode lets the current pass one way, and an LED also shines. Sensors change their resistance with light or heat, and a voltage divider turns that into a voltage. A transistor lets a tiny current control a large one, as a switch or as an amplifier. Billions of them on a chip make a processor.
