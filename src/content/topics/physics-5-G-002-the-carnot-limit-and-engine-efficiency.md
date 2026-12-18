---
title: "The Carnot Limit and Engine Efficiency"
level: 5
subject: physics
unit: "G"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The second law charges a tax on every conversion of heat into work, and the formula for the tax is the most useful number in engine design."
---
The second law of thermodynamics imposes a tax on every conversion of heat into
work. And the tax has a name and a formula, and the formula is the most
useful single number in the design of any engine, heater or refrigerator.

And the tax is paid in the temperature difference you have to work with.

## What a heat engine is

**A heat engine is a device that converts heat energy into work, by
working between a high-temperature source and a low-temperature sink.**

And the working substance, called the working fluid, goes round a cycle:
it absorbs heat from the hot reservoir, does work, rejects heat to the
cold reservoir and returns to its starting state. And so the change in its
internal energy over a cycle is zero, and the work done equals the net heat
put in.

And the efficiency is defined as the useful work out over the heat in:

$$
\eta = \frac{W}{Q_H}
$$

And it is always less than 1. And the reason is the second law.

## Carnot's argument

And Sadi Carnot published his reasoning in 1824 in "Reflections on the
Motive Power of Fire". And his first proposition was that heat, without a
cold place, cannot generate motion. And his second was that a heat engine
can be run in reverse and will behave as a refrigerator. And his third was
that the ideally efficient heat engine would be completely reversible.

And Carnot's cycle has four steps: two isothermals, at $T_H$ and $T_C$,
and two adiabats. And the rule for not wasting heat is never to allow
direct thermal contact between parts that are at appreciably different
temperatures. And that is why the two isothermals must be performed
extremely slowly, so that the temperature gap between the working fluid
and the reservoir is infinitesimal.

And that is the flaw in the idealization. And if the engine is to operate
in real time, some reversibility has to be sacrificed, and it then
develops real power, but it is no longer a true Carnot engine.

And Carnot's theorem follows: **no engine operating between two heat
reservoirs can be more efficient than a Carnot engine operating between
the same reservoirs.** And a corollary is that all reversible engines
operating between the same heat reservoirs are equally efficient.

## The formula

And Carnot himself did not give the explicit formula, because his theory
did not embrace the first law of thermodynamics, which was not then known.
And it was Clausius and Thomson who finished the argument. And the
maximum efficiency is

$$
\eta_C = 1 - \frac{T_C}{T_H}
$$

And with the temperatures in kelvin.

And the efficiency can be rearranged into the more easily understood form
that the theoretical maximum efficiency equals the difference in
temperature between the hot and cold reservoir divided by the absolute
temperature of the hot reservoir.

### Worked calculation: the tax on a steam engine

And a steam engine takes heat from a boiler at 400 °C and rejects it to a
condenser at 100 °C.

And the absolute temperatures are $T_H = 400 + 273 = 673$ K and
$T_C = 100 + 273 = 373$ K, and the fraction of the heat that must go down
the cold sink is

$$
\frac{T_C}{T_H} = \frac{373}{673} = 0.554
$$

And so the maximum efficiency is

$$
\eta_C = 1 - 0.554 = 0.446
$$

And so 55.4% of the heat has to be dumped into the condenser, and no
engine working between those two temperatures can do better. And a real
steam engine manages about 10%, and a modern combined-cycle plant with a
gas turbine in front reaches 63.62%.

And the asymmetry in the formula is worth noticing. And lowering the
temperature of the cold reservoir has more effect on the ceiling efficiency
of a heat engine than raising the temperature of the hot reservoir by the
same amount. And in the real world the cold reservoir is often the
ambient air or a river, so it is hard to move.

## Real engines

And the second law does not care about how clever the machine is. And for
a real heat engine, the total thermodynamic process is generally
irreversible, and the working fluid is brought back to its initial state
after one cycle, so the change in entropy of the fluid is zero, but the
sum of the entropy changes in the hot and cold reservoirs in this one
cyclical process is greater than zero.

And the practical consequence is a more useful number. And Curzon and
Ahlborn calculated that for an engine running at a realistic power, the
fraction of waste heat going down the cold sink is not the ratio of the
two temperatures but the square root of that number. And this result
predicts the performance of real thermal generators better than the Carnot
limit does.

And the material limits are just as binding. And the hot temperature
cannot be made extremely high for practical materials reasons, and the cold
temperature can rarely be made very low. And the highest thermal efficiency
ever certified was 63.62%, achieved at the Joetsu Thermal Power Station
No 1 in Japan in 2022.

## Running the engine backwards

And a refrigerator and a heat pump are the same machine running in reverse,
and they are judged by a different number. And the coefficient of
performance is the ratio of useful heat movement per work input:

$$
COP = \frac{Q}{W}
$$

And an electrical resistance heater has a COP of 1.0, which is
considerably lower than a well-designed heat pump, which will typically
have a COP of 3 to 5 with an external temperature of 10 °C and an internal
temperature of 20 °C.

And the Carnot limit for a heat pump working between $T_C$ and $T_H$ is

$$
COP_{Carnot} = \frac{T_C}{T_H - T_C}
$$

### Worked calculation: a heat pump

And a heat pump extracts heat from outdoor air at 5 °C and delivers it to
a room at 20 °C.

And $T_C = 278$ K and $T_H = 293$ K, and the Carnot limit is

$$
COP_{Carnot} = \frac{278}{293 - 278} = \frac{278}{15} = 18.5
$$

And a real machine manages a COP of about 4. And so for every 1 kWh of
electricity it consumes, it delivers 4 kWh of heat and moves 3 kWh from
outside. And the 1 kWh of electricity it used is the only part that
appears on the meter.

And this is why heat pumps are the most efficient way to heat a building.
And in regions accounting for 70% of world energy consumption, the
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

The Carnot efficiency $1 - T_C/T_H$ is the ceiling on any heat engine, and
the fraction of the heat that must be dumped is $T_C/T_H$ in kelvin. And
the second law imposes it through entropy, so no amount of engineering
beats it. And running the engine backwards gives the heat pump, which
reaches a coefficient of performance greater than 1, and that is what
makes it the most efficient way to heat a building.