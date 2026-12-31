---
title: "Diodes, Transistors and Integrated Circuits"
level: 5
subject: physics
unit: "M"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One-way valves, control valves, and the printing press that put billions of them on a piece of silicon the size of a fingernail."
---
What three things is every electronic device you own built from? The
first is something that blocks current in one direction. The second is something that lets a small signal control a large one. The third is a way of putting billions of the second on a piece of silicon the size of a fingernail.

The second of them is the transistor, built for the first
time in 1947 and often called one of the greatest inventions of the 20th century.

## What is a diode?

**A diode is a two-terminal electronic component that conducts electric
current primarily in one direction, with low resistance in one direction
and high resistance in the other.**

A semiconductor diode is a crystalline piece of semiconductor material
with a p-n junction connected to two terminals, and it has an exponential
current-voltage characteristic. The discovery of asymmetric electrical
conduction across the contact between a crystalline mineral and a metal
was made by the German physicist Ferdinand Braun in 1874.

The hydraulic analog is a check valve, and the terminology follows from
it: the direction of easy flow is the forward direction, and the
opposite is the reverse direction.

The current-voltage relation for a diode is exponential,

$$
I = I_S\left(e^{qV/nkT} - 1\right)
$$

where $I_S$ is the reverse saturation current, $q$ the charge of an
electron, $V$ the voltage across the diode, $T$ the temperature and $n$
the ideality factor, a number between 1 and 2.

Because the characteristic is so steep, a diode's behavior is often
simplified into a forward threshold voltage, above which there is
significant current and below which there is almost none. For silicon
that threshold is about 0.7 V, and for germanium about 0.3 V.

The diode's most common function is unidirectional current flow, and
this is what turns alternating current into direct current, a process
called rectification.

The light-emitting diode is the same junction with a different job. When
a current passes through the junction, the recombination of electrons
and holes releases energy as photons, and in gallium phosphide the band
gap puts that energy in the visible.

## What is a transistor?

**A transistor is a semiconductor device used to amplify or switch electrical
signals and power, and a voltage or current applied to one pair of the
transistor's terminals controls the current through another pair of
terminals.**

Because the controlled output power can be higher than the controlling
input power, a transistor can be used to amplify a signal.

The history is worth knowing. Julius Edgar Lilienfeld proposed the
concept of a field-effect transistor in 1925, but it was not possible to
construct a working device at that time. John Bardeen and Walter
Brattain built the first working device, a point-contact transistor, at
Bell Labs in December 1947. William Shockley, who led their group,
worked out the junction transistor the following year, and the three of
them shared the 1956 Nobel Prize in Physics. The most widely used type,
the metal-oxide-semiconductor field-effect transistor, or MOSFET, was
invented at Bell Labs between 1955 and 1960.

Transistors revolutionized electronics and paved the way for smaller and
cheaper radios, calculators and computers.

## What are the two kinds of transistor?

There are two families, and the difference is how the control works.

In a bipolar junction transistor, both kinds of charge carrier are
involved, electrons and holes. In a field-effect transistor, there is
only one kind. A MOSFET works by applying a voltage to a gate
electrode separated from a conducting channel by a thin insulating oxide,
and the field from that gate controls the number of free carriers in the
channel.

The MOSFET is the transistor on nearly every chip in the world, and that
is because it scales. It is the transistor that made the integrated
circuit practical, because vast numbers of them can be made on one wafer
at once, and the same design can be printed millions of times.

## What is an integrated circuit?

**An integrated circuit is a compact assembly of electronic circuits formed
from various electronic components, such as transistors, resistors and
capacitors, and their interconnections, fabricated onto a thin, flat piece
of semiconductor material, most commonly silicon.**

Integrated circuits are integral to computers, smartphones and
televisions, and they perform functions such as data processing, control,
memory, mass storage and power management.

The advantages over assemblies built from discrete components are
size, cost and performance. The size and cost are low because the
chips are printed as a unit by photolithography rather than constructed one
transistor at a time. Performance is high because the components
switch quickly and consume comparatively little power.

The disadvantage is the high initial cost of designing them and the
enormous capital cost of building the factory. That is why integrated
circuits are only commercially viable when high production volumes are
anticipated.

A modern chip may have many billions of transistors in an area the
size of a human fingernail, and these advances roughly follow Moore's
law.

### How do you calculate using a resistor and diode?

A 5.0 V supply drives a 1.0 kΩ resistor in series with a silicon
diode whose forward drop is 0.7 V.

The voltage across the resistor is $5.0 - 0.7 = 4.3$ V, and the
current is

$$
I = \frac{V}{R} = \frac{4.3}{1000} = 4.3 \text{ mA}
$$

The power dissipated in the resistor is

$$
P = IV = (4.3\times10^{-3})(4.3) = 18.5 \text{ mW}
$$

The power in the diode is $(4.3\times10^{-3})(0.7) = 3.0$ mW. A
quarter-watt resistor is more than adequate, and this is the kind of
calculation that decides whether a design works before you build it.

### How do you calculate a transistor as a switch?

A power MOSFET, the kind you can buy as a single part, behaves in the on
state like a resistor of a few tens of milliohms, and in the off state
like an open circuit.

A 5.0 V supply drives a load of 250 Ω through a MOSFET turned fully on.
The current is

$$
I = \frac{5.0}{250} = 0.020 \text{ A} = 20 \text{ mA}
$$

The power in the MOSFET is
$I^2 R_{\text{on}} = (0.020)^2 \times 0.05 = 2.0\times10^{-5}$ W, which is 20
microwatts, so the switch itself hardly warms up. The transistors on a
chip are far smaller and have a much higher resistance, and the chip
stays cool in another way. They are wired in pairs of opposite types, an
arrangement called CMOS, and one of each pair is always off, so almost
no current flows except at the moment of switching.

## Your turn

**Why does a diode need a threshold voltage before it conducts
appreciably?** Because the current-voltage relation is exponential, and the
junction's forward barrier has to be overcome before carriers flow in
quantity.

**A 9.0 V supply drives a resistor in series with a silicon diode that
drops 0.7 V. What is the voltage across the resistor?**
$9.0 - 0.7 = 8.3$ V, because the two voltages have to add up to the
supply.

**Why is the MOSFET so widely used?** Because it scales down well, it
consumes very little power, and vast numbers of them can be made on one
wafer at once.

**Why are integrated circuits only viable at high production volumes?**
Because the design and the fabrication plant cost a great deal, and those
costs are spread over the units produced.

**What is the forward drop of a typical silicon diode?** About 0.7 V.
The exact figure depends on the type of diode, and its datasheet gives
it for a stated current and temperature.

## What to take away

The diode is a one-way valve for current, and the transistor is a valve
that a small signal opens and closes. Both of them are made from the
same band structure that explains why some solids conduct and others do
not. The integrated circuit is the combination of them, printed by
photolithography at a scale where billions fit on a fingernail.
