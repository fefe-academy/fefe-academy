---
title: "How Power Stations Work"
level: 5
subject: physics
unit: "G"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Most of the world's electricity is made by boiling water, and every step of the chain is limited by the same law."
---
Most of the electricity in the world is made by boiling water. And the
machine that does the boiling is a heat engine, and the machine that
catches the steam is a turbine, and the machine that turns the turbine is
a generator, and the efficiency of every one of those steps is limited by
the same law of thermodynamics.

And the numbers are worth knowing. And a modern supercritical coal plant
reaches about 40% thermal efficiency, and the best combined-cycle gas
turbine ever certified reached 63.62%, and the theoretical ceiling for
any heat engine working between a 600 °C boiler and a 40 °C condenser is
about 67%.

## The Rankine cycle

**The Rankine cycle is an idealized thermodynamic cycle describing the
process by which certain heat engines, such as steam turbines or
reciprocating steam engines, allow mechanical work to be extracted from a
fluid as it moves between a heat source and heat sink.**

And it is named after William John Macquorn Rankine, a Scottish polymath
professor at Glasgow University.

And the cycle has four steps. And in the boiler, heat from the fuel
raises the working fluid, normally water, to a high-pressure gaseous
state. And that steam expands through the turbine, doing work. And then
the fluid is condensed back into a liquid, rejecting the waste heat. And a
pump returns it to the boiler, and the cycle begins again.

And the ability of a Rankine engine to harness energy depends on the
temperature difference between the heat source and heat sink. And the
greater the differential, the more mechanical power can be efficiently
extracted, as Carnot's theorem requires.

And the efficiency is limited by the high heat of vaporization of the
working fluid. And unless the pressure and temperature reach supercritical
levels in the boiler, the temperature range over which the cycle can
operate is quite small. And as of 2022 most supercritical power plants
adopt a steam inlet pressure of 24.1 MPa and an inlet temperature between
538 °C and 566 °C, which results in a plant efficiency of 40%. And if the
pressure is increased to 31 MPa the plant is called ultra-supercritical,
and the steam inlet temperature can go to 600 °C, and the thermal
efficiency reaches 42%.

And this low steam turbine entry temperature, compared with a gas turbine,
is why the Rankine cycle is often used as a bottoming cycle, with a gas
turbine in front of it.

## The turbine

**A steam turbine is a machine that extracts thermal energy from pressurized
steam and uses it to do mechanical work through a rotating output shaft.**

And its modern form was invented by Sir Charles Parsons in 1884, and it
revolutionized marine propulsion and navigation. And the turbine derives
much of its improvement in thermodynamic efficiency from the use of
multiple stages in the expansion of the steam, which results in a closer
approach to the ideal reversible expansion process.

And the largest steam turbine ever built is the 1,770 MW Arabelle steam
turbine, two units of which are to be installed at Hinkley Point C
Nuclear Power Station in England.

And about 42% of all electricity generation in the United States in 2022
was by the use of steam turbines. And the practical difficulties are rotor
imbalance, vibration, bearing wear and uneven expansion, various forms of
thermal shock.

## The generator

**A generator is an electromechanical device that converts mechanical
energy to electrical energy for use in an external circuit.**

And the first electromagnetic generator, the Faraday disk, was invented in
1831 by Michael Faraday, and generators produce nearly all of the electric
power for worldwide electric power grids.

And mechanically, a generator consists of a rotating part and a stationary
part which together form a magnetic circuit. And one of these parts
generates the magnetic field, the other has a wire winding in which the
changing field induces a current. And they are called the rotor and the
stator.

And the magnetic field can come from field coils or from permanent magnets,
and the power-producing winding is the armature.

And generators come in two broad types. And a dynamo generates pulsing
direct current using a commutator, and an alternator generates alternating
current. And alternators won, because alternating current can be
transformed up to a very high voltage for transmission and stepped down
again at the other end, and the higher the voltage the smaller the
current for the same power, and the smaller the current the smaller the
$I^2R$ loss in the transmission wires.

## The other sources

And not all electricity comes from steam.

And in a nuclear power plant, the heat comes from fission rather than
combustion, and everything downstream is identical. And nuclear power
produces 11% of all electricity in the world. And the emissions are
primarily waste heat and radioactive spent fuel.

And in a hydroelectric plant the working fluid is water driven downhill by
gravity, and in a wind turbine it is air driven by the wind, and a solar
photovoltaic cell does it differently again: it absorbs photons and
separates charge carriers directly, with no moving parts and no heat
engine at all.

And a solar cell is not subject to the Carnot limit in the way a heat
engine is, because it converts light into electricity rather than heat
into work.

### Worked calculation: the efficiency of a power station

And a coal power station burns coal with an energy content of 24 MJ/kg and
converts the energy into electricity at a net efficiency of 38%.

And the energy in one kilogram of coal is $24\times10^6$ J, and the
electricity produced is

$$
E_{elec} = 0.38 \times 24\times10^6 = 9.12\times10^6 \text{ J}
$$

And that is 9.12 MJ, which is 2.53 kWh. And to supply a town of 100,000
people at an average of 1 kW each, the station must deliver 100 MW, which
at 38% efficiency means burning coal at

$$
\dot{m} = \frac{100\times10^6}{9.12\times10^6} = 11.0 \text{ kg/s}
$$

And that is 950 tonnes of coal a day, and it is why the fuel bill is the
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

**A plant burns 500 tonnes of coal a day at 38% efficiency. How much
electricity does it produce?** $500\times10^3 \times 24\times10^6 \times
0.38 = 4.56\times10^{12}$ J per day, which is 1266 MWh.

**Why is a photovoltaic cell not limited by the Carnot efficiency?**
Because it converts light directly into separated charge carriers, rather
than using the light to make heat and then turning heat into work.

## What to take away

Most of the world's electricity is made by a heat engine, and the Rankine
cycle is the blueprint: boil a fluid, expand it through a turbine, condense
it, pump it back. And every step of that chain is limited by the same
thermodynamics, which is why real plants reach 40% and not much more. And
the generator at the end is simple, because the hard part was everything
upstream of it.