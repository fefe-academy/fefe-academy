---
title: "How Power Stations Work"
level: 5
subject: physics
unit: "G"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "About half of the world's electricity is still made by boiling water, and the second law of thermodynamics decides how much of the heat can become power."
---
How do power stations work? About half of the electricity in the world
is still made by boiling water. A boiler turns the water into steam, the
steam spins a turbine, and the turbine turns a generator. One law of
thermodynamics limits how much of the heat can become electricity.

The numbers are worth knowing. A modern supercritical coal plant reaches
about 40% thermal efficiency, and the theoretical ceiling for any heat
engine working between a 600 °C boiler and a 40 °C condenser is about
64%. The best combined-cycle gas plant on record, Keadby 2 in England,
reached 64.18% in 2024. It can do that because the gas in its first
turbine is far hotter than the steam in any boiler.

## What is the Rankine cycle?

**The Rankine cycle is an idealized thermodynamic cycle describing the
process by which certain heat engines, such as steam turbines or
reciprocating steam engines, allow mechanical work to be extracted from a
fluid as it moves between a heat source and heat sink.**

It is named after William John Macquorn Rankine, a Scottish polymath
professor at Glasgow University.

The cycle has four steps. In the boiler, heat from the fuel
raises the working fluid, normally water, to a high-pressure gaseous
state. That steam expands through the turbine, doing work. Then
the fluid is condensed back into a liquid, rejecting the waste heat. A
pump returns it to the boiler, and the cycle begins again.

The ability of a Rankine engine to harness energy depends on the
temperature difference between the heat source and heat sink. The
greater the differential, the more mechanical power can be efficiently
extracted, as Carnot's theorem requires.

The efficiency is limited by the high heat of vaporization of the
working fluid. Unless the pressure and temperature reach supercritical
levels in the boiler, the temperature range over which the cycle can
operate is quite small. As of 2022 most supercritical power plants
adopt a steam inlet pressure of 24.1 MPa and an inlet temperature between
538 °C and 566 °C, which results in a plant efficiency of 40%. At 31
MPa the plant is called ultra-supercritical. Its steam can enter the turbine at 600 °C, and the thermal efficiency reaches 42%.

This low steam turbine entry temperature, compared with a gas turbine,
is why the Rankine cycle is often used as a bottoming cycle, with a gas
turbine in front of it.

## What is a steam turbine?

**A steam turbine is a machine that extracts thermal energy from pressurized
steam and uses it to do mechanical work through a rotating output shaft.**

Its modern form was invented by Sir Charles Parsons in 1884, and it
revolutionized marine propulsion and navigation. The turbine derives
much of its improvement in thermodynamic efficiency from the use of
multiple stages in the expansion of the steam, which results in a closer
approach to the ideal reversible expansion process.

The largest steam turbine ever built is the 1,770 MW Arabelle steam
turbine, two units of which are to be installed at Hinkley Point C
Nuclear Power Station in England.

About 42% of all electricity generation in the United States in 2022 was
by the use of steam turbines. The practical difficulties are rotor
imbalance, vibration, bearing wear, and parts that expand unevenly as
they heat up.

## What is a generator?

**A generator is an electromechanical device that converts mechanical
energy to electrical energy for use in an external circuit.**

The first electromagnetic generator, the Faraday disk, was invented in
1831 by Michael Faraday. Generators now produce about nine tenths of the
electricity on the world's grids, and solar panels make most of the
rest.

Mechanically, a generator consists of a rotating part and a stationary
part which together form a magnetic circuit. One of these parts
generates the magnetic field, the other has a wire winding in which the
changing field induces a current. They are called the rotor and the
stator.

The magnetic field can come from field coils or from permanent magnets,
and the power-producing winding is the armature.

Generators come in two broad types. A dynamo generates pulsing
direct current using a commutator, and an alternator generates alternating
current. Alternators won, because alternating current can be
transformed up to a very high voltage for transmission and stepped down again at the other end. For the same power, a higher voltage means a smaller current, and a smaller current means a smaller $I^2R$ loss in the transmission wires.

## What are the other sources?

Not all electricity comes from steam.

In a nuclear power plant, the heat comes from fission rather than
combustion, and everything downstream is identical. Nuclear power
produces about 9% of all electricity in the world. What it leaves behind
is mainly waste heat and radioactive spent fuel.

In a hydroelectric plant the turbine is turned by water running downhill,
and in a wind turbine by moving air. A solar photovoltaic cell works in a different way again: it absorbs photons and
separates charge carriers directly, with no moving parts and no heat
engine at all.

A solar cell is not subject to the Carnot limit in the way a heat engine
is, because it converts light into electricity rather than heat into
work. It has a limit of its own, which is about 33% for a cell with a
single junction.

### How do you calculate a power station's efficiency?

A coal power station burns coal with an energy content of 24 MJ/kg and
converts the energy into electricity at a net efficiency of 38%.

The energy in one kilogram of coal is $24\times10^6$ J, and the
electricity produced is

$$
E_{\text{elec}} = 0.38 \times 24\times10^6 = 9.12\times10^6 \text{ J}
$$

That is 9.12 MJ, which is 2.53 kWh. To supply a town of 100,000
people at an average of 1 kW each, the station must deliver 100 MW, which
at 38% efficiency means burning coal at

$$
\dot{m} = \frac{100\times10^6}{9.12\times10^6} = 11.0 \text{ kg/s}
$$

That is 950 metric tons of coal a day, and it is why the fuel bill is the
largest operating cost of a thermal power station.

## Your turn

**Why does the Rankine cycle need a pump as well as a turbine?** To
return the condensed working fluid to the boiler at high pressure, and
the work spent doing that has to be subtracted from the work the turbine
produces.

**Why are alternators used instead of dynamos?** Because alternating
current can be transformed to a high voltage for transmission, which
reduces the current and so the $I^2R$ losses in the lines.

**What limits the efficiency of a Rankine plant?** The temperature
difference between the boiler and the condenser, and the high heat of
vaporization of the working fluid.

**A plant burns 500 metric tons of coal a day at 38% efficiency, and the coal
holds 24 MJ/kg. How much electricity does it produce?**
$500\times10^3 \times 24\times10^6 \times 0.38 = 4.56\times10^{12}$ J
per day, which is 1,267 MWh.

**Why is a photovoltaic cell not limited by the Carnot efficiency?**
Because it converts light directly into separated charge carriers, rather
than using the light to make heat and then turning heat into work.

## What to take away

Most of the world's electricity is made by a heat engine, and for steam
plants the Rankine cycle is the blueprint: boil a fluid, expand it
through a turbine, condense it, pump it back. The second law limits how
much of the heat can become work, which is why real steam plants reach
about 40% and not much more. The generator at the end wastes only a
percent or two.
