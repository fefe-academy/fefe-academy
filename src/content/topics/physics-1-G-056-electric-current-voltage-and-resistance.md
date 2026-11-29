---
title: "Electric Current, Voltage and Resistance"
level: 1
subject: physics
unit: "G"
order: 56
status: "available"
video: null
duration: null
cover: "The three quantities every circuit is about, the law that relates them, and what actually flows down the wire."
---
A circuit has three quantities in it: the current, the voltage across the battery, and the resistance of the components. One law relates all three, and it is the most used equation in electrical engineering.

## Current

**An electric current is a flow of charged particles** — electrons or ions — through an electrical conductor or space.

It is **defined as the net rate at which electric charge flows through a surface**:


$$
I = \frac{Q}{t}
$$


The unit is the **ampere**, sometimes called an "amp", symbol A, and it is equivalent to **one coulomb per second**. The ampere is an SI base unit.

The moving particles are called **charge carriers**, and they depend on the conductor:

- In circuits, usually **electrons** moving through a wire.
- In semiconductors, electrons **or holes**.
- In an **electrolyte**, ions.
- In a **plasma**, ions and electrons.

And the symbol $I$ comes from the French *intensité du courant*, and was used by André-Marie Ampère — after whom the unit is named — in his force law of 1820.

## The conventional direction

Here is a convention worth knowing, because it will confuse you if you meet it.

**The conventional direction of current is arbitrarily defined as the direction in which positive charges would flow.**

In a metal wire, the electrons actually move the other way. And the conventional current goes with the electrons' absence — the electrons moving one way looks exactly like positive charges moving the other.

So in a simple circuit: electrons flow from the negative terminal of the battery, round the circuit, and into the positive terminal. **The conventional current goes the other way.**

## Voltage

**Electric potential is the work done to move an electric charge from one
position to another within an electric field**, typically measured in
volts.

A volt is a joule per coulomb. So voltage is the **energy given to each
coulomb of charge** as it moves through something.

That framing is the useful one. A 12-volt car battery gives each coulomb
of charge 12 joules of energy.

## Resistance

And **resistance** is how much a component opposes the flow of charge.

The unit is the **ohm**, symbol Ω. One ohm is a volt per ampere.

And here is the practical thing: **a resistor turns electrical energy into
thermal energy.** That is what a resistor in a light bulb or a heater
does, and it is why they get hot.

## Ohm's law

And here is the law that ties the three together:


$$
V = IR
$$


The current flowing in a conductor is **directly proportional to the
voltage** across it. Introducing the constant of proportionality, the
resistance $R$.

Or, rearranged:


$$
I = \frac{V}{R} \qquad \text{and} \qquad R = \frac{V}{I}
$$


More precisely: **the $R$ in this relation is constant, independent of the
current.** If the resistance is not constant, the previous equation cannot
be called Ohm's law, though it can still be used as a definition of
static resistance.

## The empirical part

And this is the detail that makes it a law rather than a definition.

**Ohm's law is an empirical relation**, and it accurately describes the
conductivity of the vast majority of electrically conductive materials,
over many orders of magnitude of current.

**Some materials do not obey it.** These are called **non-ohmic**, and
they include diodes, light bulbs, and anything where heating changes the
resistance. A filament light bulb is non-ohmic, which is why its
resistance rises as it heats up.

The law was named after **Georg Ohm**, who in a treatise published in
1827 described measurements of applied voltage and current through simple
circuits containing various lengths of wire.

## A worked example

A lamp is connected to a 12-volt supply and takes a current of 2 amps.
Find its resistance.

*Step one, the givens:* voltage 12 volts, current 2 amps.

*Step two, the formula:* $R = V / I$.

*Step three, substitute:* $12 / 2 = 6$.

*Step four, the answer:* 6 ohms.

*Step five, the check:* $V = IR = 2 \times 6 = 12$ volts. It fits.

And the power? $P = VI = 12 \times 2 = 24$ watts. Which is a
twenty-four-watt lamp — the bulb size.

## What Ohm's law is actually for

Here is the thing that makes it useful rather than just familiar.

**It lets you find the third quantity when you know the other two.** But
more importantly, it connects a circuit to something you can see.

That lamp takes 2 amps because the voltage across it is 12 volts and its
resistance is 6 ohms. Change the resistance and the current changes.
Double the resistance and the current halves.

**And it is the reason the mains voltage and the appliance rating have to
match.** A 240-volt lamp on a 120-volt supply gets half the voltage, half
the current, and about a quarter of the power. It glows dimly and its
filament does not reach its working temperature.

## Your turn

**A: a resistor across a 9-volt battery draws 0.5 amps.** Its resistance
is $9 / 0.5 = 18$ ohms.

**B: the same battery with a 3-ohm resistor instead.** The current is
$9 / 3 = 3$ amps. Three times the current, and three times the power
dissipated in the resistor.

**C: why does a light bulb glow brighter as you turn the dimmer up?**
The dimmer is a variable resistor in series. Lowering its resistance
raises the current through the whole circuit, so the lamp gets more power
and runs hotter and brighter.

**D: why is a filament bulb non-ohmic?** Because its filament gets hotter
as the current rises, and a hot filament has a higher resistance. So the
current does not rise in proportion to the voltage.

## What to take away

Current is the rate of flow of charge, in amps — one coulomb per second.
Voltage is the energy given to each coulomb, in volts. Resistance opposes
the flow, in ohms. And $V = IR$ ties them together, with the resistance
constant only for ohmic materials.
