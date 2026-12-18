---
title: "The Zeroth and First Laws of Thermodynamics"
level: 4
subject: physics
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Energy cannot be created or destroyed, only moved from one place to another and changed from one form to another. The first law is the accounting."
---
Fill a bicycle pump and then push the piston down. The air inside gets
hot, the pump gets hot, and the valve is hard to push against. Now let
a compressed gas expand and it gets cold. Put a cold can of beer on a
warm table and it warms up and the table cools down.

Nothing is happening that the first law of thermodynamics does not
already account for. And the first law is bookkeeping.

## The zeroth law

And before the first law, there is the zeroth law, and it is the one
that makes the whole subject possible.

**The zeroth law of thermodynamics defines thermal equilibrium: if two
systems are each in thermal equilibrium with a third system, then they
are in thermal equilibrium with each other.**

And it is called the zeroth law because it was named later than the
others, and because it was noticed that without it temperature could
not be defined at all. The name was coined by Ralph H. Fowler in the
1930s, long after the first, second and third laws were well
established.

And the point of the law is transitivity. **If A is in equilibrium with
C, and B is in equilibrium with C, then A and B are in equilibrium with
each other.** And that lets you build a scale. You put a thermoscope
next to a series of bodies whose temperatures you have calibrated by
other means, and you have a thermometer, and then you can define
temperature as the property that decides whether two bodies are in
thermal equilibrium with each other.

And the reason the law works physically is that temperature is a
measure of how badly the energy in a system is distributed. Two bodies
in thermal equilibrium have energy flowing between them with no net
transfer, and that is the whole definition.

## Internal energy

**Internal energy is the total energy contained within a system,
excluding the bulk kinetic energy of its motion as a whole.**

And for a gas, the internal energy is the total kinetic energy of all
its molecules plus the potential energy of the interactions between
them. And that is a microscopic definition, and it is not what you
can measure.

**And the macroscopic version is the important one, and it is a
remarkably simple statement.** For an ideal gas, the internal energy
depends only on the temperature, and on nothing else:


$$
U = \frac{f}{2} nRT
$$


where $f$ is the number of degrees of freedom per molecule, $n$ is the
number of moles and $R$ is the gas constant of 8.314 J/(mol·K). And
for a monatomic gas, $f = 3$, so $U = \frac{3}{2}nRT$. And for a
diatomic gas like nitrogen at ordinary temperatures, $f = 5$, because
there are three for translation and two for rotation.

And the remarkable part is what that means. **It means that if you
compress an ideal gas, its temperature rises, because you have added
energy to it. And if you let it expand into a vacuum, its temperature
falls, because the molecules have used up their own kinetic energy to
push the container apart.**

## The first law

**The first law of thermodynamics states that when energy passes into or
out of a system, as work, heat or matter, the system's internal energy
changes in accordance with the law of conservation of energy.**

And with the convention that heat entering the system is positive and
work done by the system is positive:


$$
\Delta U = Q - W
$$


**And $W$ here is the work done by the system on its surroundings**, and
that sign convention is where most confusion comes from, so it is worth
being explicit. And $W = P \Delta V$ for a gas doing work by pushing
its surroundings apart.

**And a worked example.** And here is one that touches every term. And
consider 1.0 mol of ideal monatomic gas in a cylinder with a movable
piston, at 300 K and occupying 0.0246 m³, which is the volume of one
mole at that temperature and one atmosphere.

**And now heat the gas slowly and isothermally until its volume
doubles.** And the temperature is unchanged, so for an ideal gas
$\Delta U = 0$. And therefore:


$$
0 = Q - W \quad\Rightarrow\quad Q = W
$$


And the work done by the gas is the pressure times the change in
volume, and for an isothermal expansion of an ideal gas:


$$
W = nRT \ln\left(\frac{V_2}{V_1}\right) = 1.0 \times 8.314 \times 300 \times \ln 2 = 1729 \text{ J}
$$


**And so 1729 J of heat must have gone in, and 1729 J of work came
out, and the internal energy is unchanged.** And that is the picture
that makes the first law intuitive: energy entered as heat and left as
work, and the temperature never changed because the molecules did not
get any faster on average.

**And now a contrasting case.** And consider the same gas heated at
constant volume, so that no work is done at all, since the piston does
not move:


$$
W = P \Delta V = 0
$$



$$
\Delta U = Q = \frac{3}{2} n R \Delta T
$$


And for a temperature rise of 100 K:


$$
\Delta U = \frac{3}{2} \times 1.0 \times 8.314 \times 100 = 1247 \text{ J}
$$


**And so 1247 J of heat went in and every joule of it stayed as
internal energy**, and the temperature went up by 100 K. And that is
the difference between the two cases in one comparison: at constant
volume all the heat stays inside, and at constant pressure some of it
is spent pushing the surroundings aside.

## Enthalpy

And there is one more quantity that shows up constantly in chemistry
and engineering, and it exists because of exactly this distinction.

**Enthalpy is the total heat content of a system, defined as
$H = U + PV$.**

And the reason it is useful is that for a process at constant pressure,
the change in enthalpy is equal to the heat transferred:


$$
\Delta H = Q_P
$$


And so the familiar "heat of reaction" numbers on the label of a
chemical product are enthalpy changes, and so is the energy content of
fuel. And in the power industry, a boiler at 15 MPa and 600 °C has a
specific enthalpy of about 3258 kJ/kg, and the turbine exhaust at
7 MPa and 44 °C has about 2300 kJ/kg, and the difference is the work
the turbine extracts.

## Your turn

**500 J of heat is added to a gas and the gas does 200 J of work on
its surroundings. What happens to the internal energy?** It increases
by 300 J, since $\Delta U = Q - W = 500 - 200 = 300$ J.

**A gas is compressed quickly in an insulated cylinder. What is the
temperature change?** It rises. The work done on the gas increases its
internal energy, and because no heat leaves, $\Delta U = W$.

**Why does an ideal gas have no change in internal energy in an
isothermal expansion?** Because its internal energy depends only on
temperature, and the temperature has not changed.

**For a monatomic ideal gas, what is the change in internal energy
per kelvin per mole?** $\frac{3}{2}R = 12.5$ J/(mol·K).

**A diatomic gas is heated by 100 K. How much does its internal
energy change per mole?** $\frac{5}{2} \times 8.314 \times 100 = 2079$ J,
because at ordinary temperatures a diatomic molecule has five degrees
of freedom.

## What to take away

The zeroth law defines temperature through thermal equilibrium, and the
first law says that the internal energy of a system changes by the heat
added minus the work done. And for an ideal gas the internal energy
depends only on temperature, which is why an isothermal expansion
converts heat entirely into work. And enthalpy is the bookkeeping
convenience that makes constant-pressure processes as easy to handle
as constant-volume ones.
