---
title: "The Carnot Cycle and the Efficiency of Heat Engines"
level: 4
subject: physics
unit: "E"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every power station throws most of its energy away, and that is not bad engineering. It is the second law, and the ceiling has a formula."
---
Every power station in the world throws away most of the energy it
burns. And that is not a failure of engineering. It is arithmetic.

And the arithmetic was worked out by Sadi Carnot in 1824, and it says
there is a limit, and that the limit depends only on two temperatures.

## The ideal engine

**A Carnot cycle is an idealized thermodynamic cycle consisting of two
isothermal processes and two adiabatic processes, and it is the cycle
of the Carnot heat engine, which is the most efficient engine possible
between two given temperatures.**

And the four stages are worth naming, because they are the skeleton of
every real engine.

**The first stage is isothermal expansion at the hot temperature
$T_H$.** The working fluid is in contact with the hot reservoir and
absorbs heat $Q_H$ while expanding and doing work.

**The second stage is adiabatic expansion.** The fluid is now
thermally isolated and expands further, doing work and cooling, until
it reaches the cold temperature $T_C$.

**The third stage is isothermal compression at $T_C$.** The fluid is in
contact with the cold reservoir and gives up heat $Q_C$ while being
compressed back to the starting point.

**The fourth stage is adiabatic compression.** The fluid is compressed
further, warming up, until it returns to its initial state at $T_H$.

And the whole cycle can be repeated indefinitely, and the area enclosed
on a pressure-volume diagram is the net work done per cycle.

And the striking thing is that the working fluid does not matter at
all. Any substance that can be cycled through those four stages gives
the same efficiency.

## The efficiency

And the efficiency of a heat engine is the fraction of the heat taken
from the hot reservoir that comes out as work:


$$
\eta = \frac{W}{Q_H} = \frac{Q_H - Q_C}{Q_H}
$$


And for a reversible cycle, the entropy change of the working fluid
over the cycle is zero, because it returns to where it started. And
the two heat transfers happen at two different temperatures, so:


$$
\frac{Q_C}{T_C} = \frac{Q_H}{T_H}
$$


And substituting that into the efficiency gives the Carnot efficiency:


$$
\eta = 1 - \frac{T_C}{T_H}
$$


**And that formula is the whole subject.** And note that the
temperatures are absolute, in kelvin, and that they are the temperatures
of the reservoirs, not of the working fluid.

**And a worked example.** And consider a steam turbine whose boiler
delivers steam at 600 K and whose condenser works at 300 K. And the
best possible efficiency is:


$$
\eta_{Carnot} = 1 - \frac{300}{600} = 0.50 = 50\%
$$


And a real plant does considerably worse. And the numbers are worth
knowing. **Coal power plants in the United States average about 32%
efficiency, and German coal plants average about 40%, and
ultra-supercritical plants can reach 49%.** And a modern combined-cycle
gas turbine reaches around 60%.

And here is the reason those numbers are what they are. **A steam
plant cannot use the full 600 K.** The temperature at which water
boils at atmospheric pressure is 373 K, and raising the pressure of the
boiler raises the boiling temperature, but the metal of the boiler has
to survive the temperature, and the practical limit for a conventional
fossil-fuel boiler is around 600 to 650 °C, which is about 900 K. And
the condenser has to run above the boiling point of the cooling water
at the site, so around 300 to 320 K. And with those numbers the
Carnot limit is:


$$
\eta = 1 - \frac{310}{900} = 0.656 = 66\%
$$


**And so the real plant achieves 40% against a theoretical ceiling of
66%.** And that gap is not all engineering sloppiness. Part of it is
the fact that the working fluid has to be brought back up to the
boiler temperature every cycle, and that costs energy that never
appears as useful work.

## The refrigerator

And everything reverses for a refrigerator, and the number that matters
there is the coefficient of performance.

**A refrigerator or heat pump is a heat engine run backwards. Its
coefficient of performance is the useful cooling delivered, or the heat
delivered at the hot end, divided by the work put in.**

For an ideal Carnot refrigerator:


$$
COP = \frac{Q_C}{W} = \frac{T_C}{T_H - T_C}
$$


**And here is the worked example.** A domestic refrigerator has a
cold compartment at 273 K and a room at 293 K:


$$
COP = \frac{273}{293 - 273} = \frac{273}{20} = 13.7
$$


**And that means the refrigerator can move 13.7 joules of heat out of
the cold compartment for every joule of electricity it consumes.** And
that is not magic, and it is not a violation of the second law: the
room receives 14.7 joules for every joule of work put in, and the
room's entropy increases, so the second law is satisfied.

And that is the general shape of it. **A heat pump is more efficient
than electric heating for the simple reason that it delivers the heat
it takes from the air plus the heat it makes from the electricity.**

## Carnot's theorem

And finally the theorem that ties it together.

**Carnot's theorem states that no heat engine operating between two
given temperatures can be more efficient than a reversible engine
operating between those same temperatures.**

And the practical reading of that is important. **It means that
improving a power station's efficiency is bounded.** You can make
better boilers, better turbines, better condensers, better materials,
and you can recover more of the waste heat. And you will keep climbing
toward the Carnot limit, and you will never reach it.

And that is a strange thing to accept in an age that expects
engineering to solve everything. And it is a reminder that the second
law is not a technological constraint but a structural feature of how
energy behaves. And it is also a reminder of how much room there is:
a plant running at 40% against a ceiling of 66% still has a factor of
1.65 available, and there is a real effort in industry to capture some
of it.

## Your turn

**A Carnot engine works between 500 K and 250 K. What is its
efficiency?** $1 - 250/500 = 0.50$, so 50%.

**A Carnot engine takes in 1000 J per cycle from a reservoir at 800 K
and rejects 400 J to a reservoir at 300 K. Is this possible?**
$\eta = 1 - 300/800 = 0.625$, and $W = 1000 - 400 = 600$ J, which is
60%. And $Q_C/T_C = 400/300 = 1.333$ while $Q_H/T_H = 1000/800 = 1.25$.
The two do not match, so the cycle is not reversible and not possible
as a Carnot engine.

**Why can a refrigerator be more than 100% efficient?** Because the
efficiency figure compares the heat removed to the work put in, and
the heat removed is pumped rather than generated. The total heat
delivered is the sum.

**An engine works between 900 K and 300 K and achieves 45% of the
Carnot limit. What is its actual efficiency?** The Carnot limit is
$1 - 300/900 = 66.7\%$, so the actual efficiency is $0.45 \times 66.7\% =
30\%$.

**Why must a real engine have a lower efficiency than the Carnot
limit?** Because the real cycle is not reversible. There is friction,
there is heat loss, and there is finite temperature difference across
which heat flows, and each of those generates entropy.

## What to take away

The Carnot cycle is the ideal engine, and its efficiency is
$1 - T_C/T_H$ in absolute kelvin, and that number is a ceiling no
engine can beat. And every real power station sits below it, at 32% to
49% for coal, because the working fluid has to be heated up and cooled
down again every cycle. And the same cycle run backwards is a
refrigerator, and it is why a heat pump delivers more heat than the
electricity it consumes.
