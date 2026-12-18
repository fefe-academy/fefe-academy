---
title: "Electric Current, Voltage and Resistance"
level: 1
subject: physics
unit: "G"
order: 56
status: "available"
updated: "2026-12-10"
video: null
duration: null
cover: "The three quantities every circuit is about, the law that relates them, and what actually flows down the wire."
---
What relates the current, the voltage across the battery, and the resistance of the components? A circuit has three quantities in it: the current, the voltage across the battery, and the resistance of the components. One law relates all three, and it is the most used equation in electrical engineering.

## What is an electric current?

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

The symbol $I$ comes from the French *intensité du courant*, and was used by André-Marie Ampère — after whom the unit is named — in his force law of 1820.

## What is the conventional direction of current?

Here is a convention worth knowing, because it will confuse you if you meet it.

**The conventional direction of current is arbitrarily defined as the direction in which positive charges would flow.**

In a metal wire, the electrons actually move the other way. The conventional current goes with the electrons' absence — the electrons moving one way looks exactly like positive charges moving the other.

In a simple circuit: electrons flow from the negative terminal of the battery, round the circuit, and into the positive terminal. **The conventional current goes the other way.**

## What is voltage?

**Electric potential is the work done to move an electric charge from one
position to another within an electric field**, typically measured in
volts.

A volt is a joule per coulomb. Voltage is the **energy given to each
coulomb of charge** as it moves through something.

That framing is the useful one. A 12-volt car battery gives each coulomb
of charge 12 joules of energy.

## What is resistance?

**Resistance** is how much a component opposes the flow of charge.

The unit is the **ohm**, symbol Ω. One ohm is a volt per ampere.

Here is the practical thing: **a resistor turns electrical energy into
thermal energy.** That is what a resistor in a light bulb or a heater
does, and it is why they get hot.

## What is Ohm's law?

Here is the law that ties the three together:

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

## What makes Ohm's law an empirical relation?

This is the detail that makes it a law rather than a definition.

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

## How do you calculate resistance in a worked example?

A lamp is connected to a 12-volt supply and takes a current of 2 amps.
Find its resistance.

*Step one, the givens:* voltage 12 volts, current 2 amps.

*Step two, the formula:* $R = V / I$.

*Step three, substitute:* $12 / 2 = 6$.

*Step four, the answer:* 6 ohms.

*Step five, the check:* $V = IR = 2 \times 6 = 12$ volts. It fits.

The power? $P = VI = 12 \times 2 = 24$ watts. Which is a
twenty-four-watt lamp — the bulb size.

## What is Ohm's law actually used for?

Here is the thing that makes it useful rather than just familiar.

**It lets you find the third quantity when you know the other two.** 
more importantly, it connects a circuit to something you can see.

That lamp takes 2 amps because the voltage across it is 12 volts and its
resistance is 6 ohms. Change the resistance and the current changes.
Double the resistance and the current halves.

**It is the reason the mains voltage and the appliance rating have to
match.** A 240-volt lamp on a 120-volt supply gets half the voltage, half
the current, and about a quarter of the power. It glows dimly and its
filament does not reach its working temperature.

## How much energy does a battery give each coulomb?

The energy given to each coulomb can be written down:

$$
E = QV
$$

A 6.0 V lantern battery drives 0.50 A through a lamp for 4.0 minutes.

*Step one, find the question:* the energy the battery gives the lamp, in
joules.

*Step two, the givens:* 6.0 V, 0.50 A, and 4.0 minutes, which is 240 s.

*Step three, the equation:* $Q = It$ and $E = QV$.

*Step four, the arithmetic:* $Q = 0.50 \times 240 = 120$ C, and
$E = 120 \times 6.0 = 720$ J.

*Step five, the check:* the power is $6.0 \times 0.50 = 3.0$ W, and 3.0 W
for 240 s is 720 J, so the two routes agree.

## What mistake do people make with the volt?

A volt is a ratio, and it is easy to read it as an amount of charge. 
a battery holds chemical energy, and the volts tell you how many joules each
coulomb is given on the way round.

## What can the equations not tell you?

None of these equations says how fast the energy arrives, because that is
the power. The same 720 J delivered in half the time is twice the power.

## Your turn

**What is an electric current?** A flow of charged particles, electrons or ions, through an electrical conductor or through space. It is the movement of charge that counts, not the movement of the wire.

**What is the conventional direction of current, and why does it matter?** From positive to negative, and it is the opposite of the way the electrons actually move. It is a convention, and it will confuse you if you meet it without being told.

**What is voltage, and why is it a difference rather than an amount?** The work done to move an electric charge from one position to another within an electric field, typically measured in volts. It is a difference, not an amount: between two points.

**What is resistance, and what does it do to a voltage in a circuit?** How much a component opposes the flow of charge. It is what turns a voltage into a current, and what stops a circuit from being a short circuit.

**A lamp is connected to a 12-volt supply and takes a current of 2 amps. What is its resistance?** 6 ohms, because Ohm's law gives R equals V over I, and 12 divided by 2 is 6. A real filament lamp's resistance rises as it warms up, which is why the lamp is non-ohmic and the law is an empirical relation rather than a definition.

## What to take away

Current is the rate of flow of charge, in amps — one coulomb per second.
Voltage is the energy given to each coulomb, in volts. Resistance opposes
the flow, in ohms. $V = IR$ ties them together, with the resistance
constant only for ohmic materials.
