---
title: "Circuit Components and Their Symbols"
level: 1
subject: physics
unit: "G"
order: 58
status: "available"
updated: "2026-12-10"
video: null
duration: null
cover: "The components every circuit is built from, what each one does, and the symbols that let a diagram say it in a square centimeter."
---
What components is every circuit built from? Every circuit you will ever meet is built from a handful of components: a battery, some wires, a switch, a lamp or a resistor. Learn these and you can read almost any diagram.

## What do the circuit symbols stand for?

A circuit diagram is a drawing with rules, and the rules exist so that
the diagram says the same thing in every country.

**The cell** (one of these) is the symbol for a single cell or battery.
The long line is the **positive** terminal and the short thick line is
the **negative**. Each pair of long-and-short is one cell, so a battery
is drawn as several pairs.

**The switch** is a break in the line with a lever across it.

**The lamp** is a circle with a cross through it. That cross is the
filament.

**The resistor** is a rectangle. A **variable resistor** has an arrow
through it, and a **thermistor** has a small line across it that is the
temperature sensor.

**The cell switch and the fuse** complete the set you will meet most.

One rule that catches everyone: **a circuit diagram shows the
components, not their shape.** A resistor is a rectangle whether it is a
little carbon one the size of a grain of rice or a big ceramic one you
can hold in your hand.

## What are the components and what does each do?

### What does a battery or cell do?

**Stores chemical energy and converts it into electrical energy.**

The voltage between the terminals is the push. A single cell gives about
1.5 volts; a car battery is twelve cells at about 2.1 volts each, giving
12.6 volts.

Inside, the chemistry separates charge: electrons are driven to one
terminal and removed from the other. That separation creates the electric
field that pushes the current round the circuit.

### What does a resistor do?

**Opposes the current and turns the energy into heat.**

That is the whole job. A resistor is a deliberate energy heater, and
that is why it gets hot. The heating is not a side effect — it is the
purpose.

Resistance depends on the material, the length, the cross-section
and the temperature. Longer wire has more resistance, thicker wire less.
Which is why a fuse is a very thin piece of wire: it has to heat up and
melt before the wiring does.

### What does a lamp do?

**Converts electrical energy into light and heat.**

The filament is a fine wire of tungsten in a sealed glass bulb. The
current heats it until it glows. It is the classic **non-ohmic**
component: the filament's resistance rises sharply as it gets hotter, so
the current does not rise in proportion to the voltage.

That is also why a light bulb flickers when it is about to fail. The
filament thins, the hot spot gets thinner still, and eventually it
melts at that point.

### What does a switch do?

**Opens or closes the path.**

Closing it completes the circuit and the current starts. Opening it
breaks the path and the current stops — and because the current stops
instantly while the magnetic field around the wire collapses, there is a
large voltage spike across the switch as it opens. That is the spark you
see in the dark, and the reason light switches are rated for the current
they carry.

### What does a fuse do?

**Protects the wiring.**

A thin piece of metal in series with the circuit. If the current gets too
large, the fuse heats up and melts, breaking the circuit.

The important detail: **a fuse protects the wire, not the
appliance.** A blown fuse means something drew too much current. It is a
symptom, not a fix.

### What does an LED do?

**A diode that emits light when current flows forwards through it.**

A diode lets current flow one way only, and an LED is a diode with a
light-emitting semiconductor chip. It needs a **resistor in series** to
limit the current — without one, the LED draws too much and destroys
itself.

It is non-ohmic in a very particular way: a diode has a forward
voltage, typically about 2 volts for a red LED, and once past it the
current rises very steeply. That steepness is exactly why the series
resistor is not optional.

### What does a thermistor do?

**A resistor whose resistance changes with temperature.**

Two kinds. An **NTC** thermistor has a resistance that **falls** as the
temperature rises. A **PTC** has one that **rises**.

That makes them the sensing element in almost everything that has a
temperature control: ovens, fridges, central heating, hair dryers, and
the sensors in a modern car engine.

## Why does a circuit need a complete path?

One last thing, which is the reason the first thing you learn about
circuits is the battery.

**A current needs a complete path.** If there is a gap anywhere in the
loop, no current flows at all. Ever.

That is why a switch works: opening it makes the path incomplete.

It is why a circuit diagram is drawn as a **loop**. Every component
has to be connected to the next, and the last one back to the first.

## What does the resistance of a wire depend on?

The resistance of a length of wire can be written down:

$$
R = \rho \frac{L}{A}
$$

$\rho$ is the resistivity of the material in ohm meters, and $L$ and
$A$ are the length and the cross-sectional area.

The flex on a lamp is 2.0 m of copper with a cross-section of 1.0 mm²,
and copper has a resistivity of $1.7 \times 10^{-8}$ ohm meters.

*Step one, find the question:* the resistance of the flex, in ohms.

*Step two, the givens:* $\rho = 1.7 \times 10^{-8}$ ohm m, $L = 2.0$ m, and
$A = 1.0\ \text{mm}^2 = 1.0 \times 10^{-6}\ \text{m}^2$.

*Step three, the equation:* $R = \rho L / A$.

*Step four, the arithmetic:*
$R = \frac{1.7 \times 10^{-8} \times 2.0}{1.0 \times 10^{-6}} = 0.034$ ohm.

*Step five, the check:* a 12 V lamp taking 2 A has 6 ohms, so the wire has to
come out far smaller, and 0.034 ohm is about 180 times smaller, which is why
the flex stays cool and the lamp does the heating.

## What does the formula leave out?

There is no temperature in that equation, and yet the resistance of a
metal rises as it gets hotter. The formula holds at one temperature only,
which is why a filament lamp is non-ohmic.

## What can the symbols not tell you?

A symbol names a component and says nothing about its value. A
rectangle is every resistor from a fraction of an ohm to several million
ohms, and the value has to be written beside it.

## Your turn

**Why do circuit symbols have rules at all?** So that a circuit diagram says the same thing in every country. A symbol is a shared language, and the alternative would be drawing the actual components.

**What does a battery or cell do?** It stores chemical energy and converts it into electrical energy. The voltage between its terminals is the push that drives the current round the circuit.

**What does a resistor do?** It opposes the flow of charge. It turns the push from the battery into a controlled current, and it also is where the energy that is not wanted ends up as heat.

**What does a switch do?** It opens or closes the path. That is the whole of it, and it is why the switch is the component you reach for when you want to stop a circuit doing something.

**Why does a circuit need a complete path?** Because a current needs somewhere to go. A current cannot flow round an open circuit at all, which is why the battery is the first thing you learn about.

## What to take away

A circuit is a loop of components: a source, a path, and something to
use the energy. Each component has one job — the battery pushes, the
resistor resists and heats, the lamp converts to light, the switch opens
the path, the fuse protects the wiring. The symbols are universal.
