---
title: "Diodes, Transistors and Integrated Circuits"
level: 5
subject: physics
unit: "F"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "One-way valves, control valves, and the printing press that put billions of them on a piece of silicon the size of a fingernail."
---
Every electronic device you own is built from three things: something that
blocks current in one direction, something that lets a small signal
control a large one, and a way of putting millions of the second thing on
a piece of silicon the size of a fingernail.

And the transistor that makes the third thing possible was invented in
1947. And it is considered one of the 20th century's greatest inventions.

## The diode

**A diode is a two-terminal electronic component that conducts electric
current primarily in one direction, with low resistance in one direction
and high resistance in the other.**

And a semiconductor diode is a crystalline piece of semiconductor material
with a p-n junction connected to two terminals, and it has an exponential
current-voltage characteristic. And the discovery of asymmetric electrical
conduction across the contact between a crystalline mineral and a metal
was made by the German physicist Ferdinand Braun in 1874.

And the hydraulic analog is a check valve, and the terminology follows
from it: the direction of easy flow is the forward direction, and the
opposite is reverse bias.

And the current-voltage relation for a diode is exponential,

$$
I = I_S\left(e^{qV/nkT} - 1\right)
$$

where $I_S$ is the reverse saturation current and $n$ the ideality factor.

And because the characteristic is so steep, a diode's behavior is often
simplified into a forward threshold voltage, above which there is
significant current and below which there is almost none. And for silicon
that threshold is about 0.7 V, and for germanium about 0.3 V.

And the diode's most common function is unidirectional current flow, and
this is what turns alternating current into direct current, a process
called rectification.

And the light-emitting diode is the same junction with a different job. And
when a current passes through the junction, the recombination of electrons
and holes releases energy as photons, and in gallium phosphide the band
gap puts that energy in the visible.

## The transistor

**A transistor is a semiconductor device used to amplify or switch electrical
signals and power, and a voltage or current applied to one pair of the
transistor's terminals controls the current through another pair of
terminals.**

And because the controlled output power can be higher than the controlling
input power, a transistor can be used to amplify a signal.

And the history is worth knowing. And Julius Edgar Lilienfeld proposed the
concept of a field-effect transistor in 1925, but it was not possible to
construct a working device at that time. And the first working device was
a point-contact transistor invented in 1947 by John Bardeen, Walter
Brattain and William Shockley at Bell Labs, who shared the 1956 Nobel Prize
in Physics for it. And the most widely used type, the
metal-oxide-semiconductor field-effect transistor, or MOSFET, was invented
at Bell Labs between 1955 and 1960.

And transistors revolutionized electronics and paved the way for smaller and
cheaper radios, calculators and computers.

## The two kinds of transistor

And there are two families, and the difference is how the control works.

And in a bipolar junction transistor, both kinds of charge carrier are
involved, electrons and holes. And in a field-effect transistor, there is
only one kind. And a MOSFET works by applying a voltage to a gate
electrode separated from a conducting channel by a thin insulating oxide,
and the field from that gate controls the number of free carriers in the
channel.

And the MOSFET is the transistor on nearly every chip in the world, and
that is because it scales. And it is the transistor that made the
integrated circuit practical, because thousands of them can be fabricated
on one wafer at once, and the same design can be printed millions of times.

## The integrated circuit

**An integrated circuit is a compact assembly of electronic circuits formed
from various electronic components, such as transistors, resistors and
capacitors, and their interconnections, fabricated onto a thin, flat piece
of semiconductor material, most commonly silicon.**

And integrated circuits are integral to computers, smartphones and
televisions, and they perform functions such as data processing, control,
memory, mass storage and power management.

And the advantages over assemblies built from discrete components are
size, cost and performance. And the size and cost are low because the
chips are printed as a unit by photolithography rather than constructed one
transistor at a time. And performance is high because the components
switch quickly and consume comparatively little power.

And the disadvantage is the high initial cost of designing them and the
enormous capital cost of building the factory. And that is why integrated
circuits are only commercially viable when high production volumes are
anticipated.

And a modern chip may have many billions of transistors in an area the
size of a human fingernail, and these advances roughly follow Moore's
law.

### Worked calculation: a resistor and a diode

And a 5.0 V supply drives a 1.0 kΩ resistor in series with a silicon
diode whose forward drop is 0.7 V.

And the voltage across the resistor is $5.0 - 0.7 = 4.3$ V, and the
current is

$$
I = \frac{V}{R} = \frac{4.3}{1000} = 4.3 \text{ mA}
$$

And the power dissipated in the resistor is

$$
P = IV = (4.3\times10^{-3})(4.3) = 18.5 \text{ mW}
$$

And the power in the diode is $(4.3\times10^{-3})(0.7) = 3.0$ mW. And a
quarter-watt resistor is more than adequate, and this is the kind of
calculation that decides whether a design works before you build it.

### Worked calculation: a transistor as a switch

And a MOSFET in the on state behaves like a resistor of a few tens of
milliohms, and in the off state like an open circuit.

And a 5.0 V supply drives a load of 250 Ω through a MOSFET turned fully on.
And the current is

$$
I = \frac{5.0}{250} = 0.020 \text{ A} = 20 \text{ mA}
$$

And the power in the MOSFET is $I^2 R_{on} = (0.020)^2 \times 0.05 =
2.0\times10^{-5}$ W, which is 20 microwatts, and which is why a modern
switching element can be placed millions of times on a chip without
overheating.

## Your turn

**Why does a diode need a threshold voltage before it conducts
appreciably?** Because the current-voltage relation is exponential, and the
junction's forward barrier has to be overcome before carriers flow in
quantity.

**What is a diode's forward voltage drop used for?** In design, it is
subtracted from the supply to find the voltage across the rest of the
circuit, which is how the resistor-and-diode calculation above works.

**Why is the MOSFET so widely used?** Because it scales down well, it
consumes very little power, and thousands can be fabricated on one wafer
at once.

**Why are integrated circuits only viable at high production volumes?**
Because the design and the fabrication plant cost a great deal, and those
costs are spread over the units produced.

**What is the forward drop of a typical silicon diode at 20 mA and
25 °C?** Between 0.6 V and 0.7 V, and datasheets quote a typical or
maximum value at a specified current and temperature.

## What to take away

The diode is a one-way valve for current, and the transistor is a valve
that a small signal opens and closes. And both of them are made from the
same band structure that explains why some solids conduct and others do
not. And the integrated circuit is the combination of them, printed by
photolithography at a scale where billions fit on a fingernail.