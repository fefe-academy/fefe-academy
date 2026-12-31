---
title: "The Carnot Limit and Engine Efficiency"
level: 5
subject: physics
unit: "N"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The second law charges a tax on every conversion of heat into work, and the formula for the tax is the most useful number in engine design."
---
What does the second law of thermodynamics impose on every conversion of heat into work? It imposes a tax; the tax has a name and a formula, and the formula is the most useful single number in the design of any engine, heater or refrigerator.

How big it is depends only on the two temperatures you have to work
between.

## What is a heat engine?

**A heat engine is a device that converts heat energy into work, by
working between a high-temperature source and a low-temperature sink.**

The working substance, called the working fluid, goes around a cycle:
it absorbs heat from the hot reservoir, does work, rejects heat to the
cold reservoir and returns to its starting state. The change in its
internal energy over a cycle is zero, and the work done equals the net heat
put in.

The efficiency is defined as the useful work out over the heat in:

$$
\eta = \frac{W}{Q_H}
$$

It is always less than 1. The reason is the second law.

## What was Carnot's argument?

Sadi Carnot published his reasoning in 1824 in "Reflections on the
Motive Power of Fire". His first proposition was that heat, without a
cold place, cannot generate motion. His second was that a heat engine
can be run in reverse and will behave as a refrigerator. His third was
that the ideally efficient heat engine would be completely reversible.

Carnot's cycle has four steps: two isothermals, at $T_H$ and $T_C$,
and two adiabats. The rule for not wasting heat is never to allow
direct thermal contact between parts that are at appreciably different
temperatures. That is why the two isothermals must be performed
extremely slowly, so that the temperature gap between the working fluid
and the reservoir is infinitesimal.

That is the flaw in the idealization. If the engine is to operate
in real time, some reversibility has to be sacrificed, and it then
develops real power, but it is no longer a true Carnot engine.

Carnot's theorem follows: **no engine operating between two heat
reservoirs can be more efficient than a Carnot engine operating between
the same reservoirs.** A corollary is that all reversible engines
operating between the same heat reservoirs are equally efficient.

## What is the formula for maximum efficiency?

Carnot himself did not give the explicit formula, because his theory
did not embrace the first law of thermodynamics, which was not then known.
It was Clausius and Thomson who finished the argument. The
maximum efficiency is

$$
\eta_C = 1 - \frac{T_C}{T_H}
$$

The temperatures have to be in kelvin.

Put another way, the maximum efficiency is the difference between the
two temperatures divided by the temperature of the hot reservoir.

### How is the tax on a steam engine calculated?

A steam engine takes heat from a boiler at 400 °C and rejects it to a
condenser at 100 °C.

The absolute temperatures are $T_H = 400 + 273 = 673$ K and
$T_C = 100 + 273 = 373$ K, and the fraction of the heat that must go down
the cold sink is

$$
\frac{T_C}{T_H} = \frac{373}{673} = 0.554
$$

The maximum efficiency is

$$
\eta_C = 1 - 0.554 = 0.446
$$

55.4% of the heat has to be dumped into the condenser, and no engine
working between those two temperatures can do better. An old steam
locomotive managed less than 10%. A modern combined-cycle plant beats
60%, but only because its gas turbine starts far hotter than this
boiler.

The asymmetry in the formula is worth noticing. Lowering the
temperature of the cold reservoir has more effect on the ceiling efficiency
of a heat engine than raising the temperature of the hot reservoir by the
same amount. In the real world the cold reservoir is often the
ambient air or a river, so it is hard to move.

## What happens in real heat engines?

The second law does not care about how clever the machine is. In
a real heat engine the process as a whole is irreversible. The working fluid comes back to its initial state after each cycle, so its own entropy does not change, but the total entropy of the hot and cold reservoirs goes up.

The practical consequence is a more useful number. Curzon and
Ahlborn calculated that for an engine running at a realistic power, the
fraction of waste heat going down the cold sink is not the ratio of the
two temperatures but the square root of that number. This result
predicts the performance of real thermal generators better than the Carnot
limit does.

The material limits are just as binding. The hot temperature cannot be
made extremely high for practical materials reasons, and the cold
temperature can rarely be made very low. The most efficient
combined-cycle power plant in the Guinness World Records list is Keadby
2 in England, which reached 64.18% in 2024.

## What happens when an engine runs backwards?

A refrigerator and a heat pump are the same machine running in reverse,
and they are judged by a different number. The coefficient of
performance is the ratio of useful heat movement per work input:

$$
\text{COP} = \frac{Q}{W}
$$

An electrical resistance heater has a COP of 1.0, which is
considerably lower than a well-designed heat pump, which will typically
have a COP of 3 to 5 with an external temperature of 10 °C and an internal
temperature of 20 °C.

The Carnot limit for a heat pump that warms a room at $T_H$ with heat
taken from outdoors at $T_C$ is

$$
\text{COP}_{\text{Carnot}} = \frac{T_H}{T_H - T_C}
$$

### How do you work through a heat pump calculation?

A heat pump extracts heat from outdoor air at 5 °C and delivers it to
a room at 20 °C.

$T_C = 278$ K and $T_H = 293$ K, and the Carnot limit is

$$
\text{COP}_{\text{Carnot}} = \frac{293}{293 - 278} = \frac{293}{15} = 19.5
$$

For a refrigerator, where the heat taken out of the cold side is the
useful part, the top line is $T_C$ instead. A real heat pump manages a
COP of about 4. For every 1 kWh of electricity it consumes, it delivers
4 kWh of heat and moves 3 kWh from outside. The 1 kWh of electricity it
used is the only part that appears on the meter.

This is why heat pumps are the most efficient way to heat a building.
In regions accounting for 70% of world energy consumption, the
emissions savings of heat pumps compared with a high-efficiency gas boiler
are on average above 45% and reach 80% in countries with cleaner
electricity mixtures.

## Your turn

**What is the maximum efficiency of an engine working between 500 K and
300 K?** $\eta_C = 1 - 300/500 = 0.40$, so 40%.

**Why does a Carnot engine have to run slowly?** Because the isothermals
must be performed with an infinitesimal temperature gap between the
working fluid and the reservoir, or heat would flow without doing work.

**A heat pump has a COP of 3.5. How much heat does it deliver for 1 kWh
of electricity?** 3.5 kWh, of which 2.5 kWh was taken from the outdoor
air.

**Why is a resistance heater's COP of 1.0 so bad?** Because it turns
all of its electricity into heat, so every unit of useful heat costs a unit
of electricity, and it cannot pump heat from a colder place.

**What happens to the Carnot efficiency if the cold reservoir is made
colder?** It rises, and it rises more than it would if the hot reservoir
were made hotter by the same amount.

## What to take away

The Carnot efficiency $1 - T_C/T_H$ is the ceiling on any heat engine,
and the fraction of the heat that must be dumped is $T_C/T_H$ in kelvin.
The second law imposes it through entropy, so no amount of engineering
beats it. Running the engine backwards gives the heat pump, which
reaches a coefficient of performance greater than 1, and that is what
makes it the most efficient way to heat a building.
