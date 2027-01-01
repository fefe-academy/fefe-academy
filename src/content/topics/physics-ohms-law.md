---
title: "Ohm's Law"
level: 2
subject: physics
unit: "E"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Three quantities live in every circuit, and if you know two of them you have the third. Learn the law that ties them together, and when a wire refuses to obey it."
---
A bird sits calmly on a cable, and a person who touches the same cable could die. A phone charger gives 5 V and barely warms your hand, while a stove takes so much current that it needs its own thick wires. To make sense of all this, you need only three quantities and one short law.

## What are the three quantities?

Think of water that flows down from a tank on a hill through a pipe.

| Quantity | In the circuit | With water | Unit |
| --- | --- | --- | --- |
| **Voltage**, $V$ | the push that the battery gives to the charges | the height of the tank | volt (V) |
| **Current**, $I$ | how much charge passes each second | how much water passes each second | ampere (A) |
| **Resistance**, $R$ | how hard it is to get through | how narrow the pipe is | ohm (Ω) |

The current is the charge divided by the time: $I = \frac{q}{t}$. One ampere means one coulomb every second.

Voltage is always measured **between two points**. That's why the bird is safe. Both of its feet are at nearly the same voltage, so nothing pushes a current through it.

## What did Ohm find?

In 1827 Georg Ohm published the result of years of patient measuring. In a metal wire, if you double the voltage, the current doubles. They're directly proportional:

$$
V = I\,R
$$

From here, $I = \frac{V}{R}$ and $R = \frac{V}{I}$. More voltage means more current, and more resistance means less.

**Example 1.** A lamp with a resistance of 12 Ω is connected to a 6 V battery. What current flows?

$$
I = \frac{V}{R} = \frac{6}{12} = 0.5 \text{ A}
$$

**Example 2.** A heater takes 8 A from a 230 V outlet. What is its resistance?

$$
R = \frac{V}{I} = \frac{230}{8} = 28.75 \approx 29\ \Omega
$$

**Example 3.** A current of 20 mA flows through a resistor of 470 Ω. What is the voltage across it? First change the unit: 20 mA is 0.020 A. Then $V = 0.020 \times 470 = 9.4$ V.

## How do you measure them?

- An **ammeter** measures current. The current has to go **through** it, so you open the circuit and put it in the gap, in series.
- A **voltmeter** measures voltage. It compares two points, so you connect it **across** the component, in parallel, without opening anything.

![A circuit with a battery, a switch and a resistor. An ammeter is in the loop with them, and a voltmeter is connected across the resistor.](/figures/ohmcircuit.svg)

If you swap them, the voltmeter stops nearly all the current, and the ammeter lets so much through that it may burn. Most people use a **multimeter**, which does both jobs, and the first thing to check is where its dial points.

## What does the graph tell you?

Measure the current for several voltages and draw the voltage against the current. For a resistor, you get a straight line through the origin. Its slope is the resistance.

| $V$ (V) | 1.5 | 3.0 | 4.5 | 6.0 |
| --- | --- | --- | --- | --- |
| $I$ (A) | 0.10 | 0.20 | 0.30 | 0.40 |

Here each quotient gives the same: $\frac{1.5}{0.10} = \frac{6.0}{0.40} = 15\ \Omega$.

Not everything behaves like that. In an old light bulb the filament reaches more than 2,000 °C, and its resistance becomes about ten times as large as when it's cold. Its graph bends. A diode lets the current pass one way and blocks it the other way. Such components are called **non-ohmic**. You can still divide $V$ by $I$ at each point, but you get a different resistance every time.

## How much current can hurt you?

What hurts is the current that goes through your body, and it needs a voltage to push it. Dry skin has a resistance of some tens of thousands of ohms. With a 9 V battery, less than one milliampere flows, and you feel nothing. Wet skin may have only 1,000 Ω. With 230 V from the wall, that would be 0.23 A, and a tenth of an ampere through the chest can stop a heart. So never touch plugs or switches with wet hands.

## Your turn

**What is the current in a 20 Ω resistor connected to 10 V?** $I = \frac{10}{20} = 0.5$ A.

**If you double the resistance with the same battery, what happens to the current?** It's halved.

**How do you connect a voltmeter?** In parallel, with its two ends at the two sides of the component.

**What is the slope of a graph of voltage against current for a resistor?** Its resistance.

**Why is it more dangerous to touch a switch with wet hands?** Wet skin has much less resistance, so the same voltage pushes a larger current through you.

## What to take away

Voltage pushes, current flows and resistance holds back. In metals and resistors, $V = I\,R$. Put the ammeter in series and the voltmeter in parallel. A straight line through the origin in a graph of V against I shows that the component obeys Ohm's law, and its slope is the resistance. Change milliamperes to amperes first.
