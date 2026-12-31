---
title: "The Zeroth and First Laws of Thermodynamics"
level: 4
subject: physics
unit: "F"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Energy cannot be created or destroyed, only moved from one place to another and changed from one form to another. The first law is the accounting."
---
What do the zeroth and first laws of thermodynamics explain? They
explain what happens when you fill a bicycle pump and then push the
piston down: the air inside gets hot, the pump gets hot, and the valve
is hard to push against. Let a compressed gas expand and it gets cold.
Put a cold can of soda on a warm table and it warms up and the table
cools down.

Nothing is happening that the first law of thermodynamics does not
already account for. The first law is bookkeeping.

## What is the zeroth law?

Before the first law, there is the zeroth law, and it is the one
that makes the whole subject possible.

**The zeroth law of thermodynamics defines thermal equilibrium: if two
systems are each in thermal equilibrium with a third system, then they
are in thermal equilibrium with each other.**

It is called the zeroth law because it was named later than the
others, and because it was noticed that without it temperature could
not be defined at all. The name was coined by Ralph H. Fowler in the
1930s, long after the first, second and third laws were well
established.

The point of the law is transitivity. **If A is in equilibrium with C,
and B is in equilibrium with C, then A and B are in equilibrium with
each other.** That is what makes a thermometer possible. Touch it to one
body and then to another, and if it settles at the same reading both
times, the two bodies are at the same temperature, even if they never
touch each other.

The reason the law works physically is that temperature measures the
average random kinetic energy of the particles. When two bodies at
different temperatures touch, energy passes from the hotter one to the
colder one until those averages match. After that, energy still crosses
in both directions, with no net transfer, and that is thermal
equilibrium.

## What is internal energy?

**Internal energy is the total energy contained within a system,
excluding the bulk kinetic energy of its motion as a whole.**

For a gas, the internal energy is the total kinetic energy of all
its molecules plus the potential energy of the interactions between
them. That is a microscopic definition, and it is not what you
can measure.

**The macroscopic version is the important one, and it is a
remarkably simple statement.** For an ideal gas, the internal energy
depends only on the temperature, and on nothing else:

$$
U = \frac{f}{2} nRT
$$

where $f$ is the number of degrees of freedom per molecule, $n$ is the
number of moles and $R$ is the gas constant of 8.314 J/(mol·K).
For a monatomic gas, $f = 3$, so $U = \frac{3}{2}nRT$. For a
diatomic gas like nitrogen at ordinary temperatures, $f = 5$, because
there are three for translation and two for rotation.

The remarkable part is what that means. **It means that if you squeeze
an ideal gas quickly, its temperature rises, because the piston has done
work on it. If the gas pushes the piston out instead, its temperature
falls, because that work came out of the kinetic energy of its own
molecules.** If it expands into a vacuum there is nothing to push
against, so it does no work and an ideal gas keeps its temperature.

## What is the first law?

**The first law of thermodynamics states that when energy passes into or
out of a system, as work, heat or matter, the system's internal energy
changes in accordance with the law of conservation of energy.**

Count everything that enters the system as positive, both the heat and
the work done on it:

$$
\Delta U = Q + W
$$

**$W$ here is the work done on the system**, and that sign is where most
confusion comes from. A gas that expands against a pressure $P$ does work
on its surroundings, so energy leaves it and $W = -P\,\Delta V$ is negative.
When it is compressed, $\Delta V$ is negative and $W$ is positive. Some
books count the work done by the gas instead and write
$\Delta U = Q - W$. The physics is the same, so check which one a book
uses before you put numbers in.

**A worked example.** Here is one that touches every term. Consider 1.0
mol of ideal monatomic gas in a cylinder with a movable piston, at 300 K
and occupying 0.0246 m³, which is the volume of one mole at that
temperature and one atmosphere.

**Now heat the gas slowly and isothermally until its volume
doubles.** The temperature is unchanged, so for an ideal gas
$\Delta U = 0$. Therefore:

$$
0 = Q + W \quad\Rightarrow\quad Q = -W
$$

The pressure falls as the gas expands, so the work is an integral, and
for an isothermal expansion of an ideal gas:

$$
W = -\int_{V_1}^{V_2} P\,dV = -nRT \ln\left(\frac{V_2}{V_1}\right) = -1.0 \times 8.314 \times 300 \times \ln 2 = -1729 \text{ J}
$$

**1729 J of heat went in, 1729 J of work came out, and the
internal energy is unchanged.** That is the picture
that makes the first law intuitive: energy entered as heat and left as
work, and the temperature never changed because the molecules did not
get any faster on average.

**Now a contrasting case.** Consider the same gas heated at
constant volume, so that no work is done at all, since the piston does
not move:

$$
W = -P\,\Delta V = 0
$$

$$
\Delta U = Q = \frac{3}{2} n R \Delta T
$$

For a temperature rise of 100 K:

$$
\Delta U = \frac{3}{2} \times 1.0 \times 8.314 \times 100 = 1247 \text{ J}
$$

**1247 J of heat went in and every joule of it stayed as internal
energy**, and the temperature went up by 100 K. That is the difference
between the two cases in one comparison: at constant temperature all of
the heat left again as work, and at constant volume all of it stayed
inside.

## What is enthalpy?

There is one more quantity that shows up constantly in chemistry
and engineering, and it exists because of exactly this distinction.

**Enthalpy is the internal energy of a system plus its pressure times
its volume, $H = U + PV$.** The extra term is the energy it takes to
push the surroundings aside and make room for the system.

The reason it is useful is that for a process at constant pressure,
the change in enthalpy is equal to the heat transferred:

$$
\Delta H = Q_P
$$

The "heat of reaction" numbers in chemistry tables are enthalpy changes,
and so is the energy content of a fuel. In a power station, steam
leaving the boiler at 15 MPa and 600 °C has a specific enthalpy of about
3580 kJ/kg. After the turbine it reaches the condenser at about 9 kPa
and 44 °C with about 2300 kJ/kg, and the difference is the work the
turbine extracts.

## Your turn

**500 J of heat is added to a gas and the gas does 200 J of work on
its surroundings. What happens to the internal energy?** It increases
by 300 J, since $\Delta U = Q + W = 500 + (-200) = 300$ J.

**A gas is compressed quickly in an insulated cylinder. What happens to
its temperature?** It rises. The piston does work on the gas, no heat
can leave, and all of that work ends up as extra internal energy.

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
added plus the work done on it. For an ideal gas the internal energy
depends only on temperature, which is why an isothermal expansion
converts heat entirely into work. Enthalpy is the bookkeeping
convenience that makes constant-pressure processes as easy to handle
as constant-volume ones.
