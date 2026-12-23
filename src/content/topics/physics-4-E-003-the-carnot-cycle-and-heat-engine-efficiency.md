---
title: "The Carnot Cycle and the Efficiency of Heat Engines"
level: 4
subject: physics
unit: "E"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Most power stations that run on heat throw away more than half of it, and that is not bad engineering. It is the second law, and the ceiling has a formula."
---
Why do most power stations that run on heat throw away more than half of
it? It is not a failure of engineering; it is arithmetic.

The arithmetic was worked out by Sadi Carnot in 1824. It says that
there is a limit, and that the limit depends only on two temperatures.

## What is the ideal engine?

**A Carnot cycle is an idealized thermodynamic cycle consisting of two
isothermal processes and two adiabatic processes, and it is the cycle
of the Carnot heat engine, which is the most efficient engine possible
between two given temperatures.**

The four stages are worth naming, because they are the skeleton of
every real engine.

**The first stage is isothermal expansion at the hot temperature
$T_H$.** The working fluid is in contact with the hot reservoir and
absorbs heat $Q_H$ while expanding and doing work.

**The second stage is adiabatic expansion.** The fluid is now
thermally isolated and expands further, doing work and cooling, until
it reaches the cold temperature $T_C$.

**The third stage is isothermal compression at $T_C$.** The fluid is in
contact with the cold reservoir and gives up heat $Q_C$ while being
compressed.

**The fourth stage is adiabatic compression.** The fluid is compressed
further, warming up, until it returns to its initial state at $T_H$.

The whole cycle can be repeated indefinitely, and the area enclosed
on a pressure-volume diagram is the net work done per cycle.

The striking thing is that the working fluid does not matter at
all. Any substance that can be cycled through those four stages gives
the same efficiency.

## What is the efficiency of a heat engine?

The efficiency of a heat engine is the fraction of the heat taken
from the hot reservoir that comes out as work:

$$
\eta = \frac{W}{Q_H} = \frac{Q_H - Q_C}{Q_H}
$$

For a reversible cycle, the entropy change of the working fluid over the
cycle is zero, because it returns to where it started. The two heat
transfers happen at two different temperatures, so:

$$
\frac{Q_C}{T_C} = \frac{Q_H}{T_H}
$$

Substituting that into the efficiency gives the Carnot efficiency:

$$
\eta = 1 - \frac{T_C}{T_H}
$$

**That formula is the whole subject.** Note that the
temperatures are absolute, in kelvin, and that they are the temperatures
of the reservoirs, not of the working fluid.

**A worked example.** Consider a steam turbine whose boiler
delivers steam at 600 K and whose condenser works at 300 K. The
best possible efficiency is:

$$
\eta_{\text{Carnot}} = 1 - \frac{300}{600} = 0.50 = 50\%
$$

A real plant does considerably worse. The numbers are worth
knowing. **Coal power plants in the United States average about 32%
efficiency and German ones about 40%, while the best ultra-supercritical plants reach 49%.** A modern combined-cycle
gas turbine reaches around 60%.

Here is where those numbers come from. Water boils at 373 K at
atmospheric pressure, and raising the pressure in the boiler raises the
boiling temperature. The metal of the boiler has to survive the heat, so
the practical limit for a conventional fossil-fuel boiler is around 600
to 650 °C, which is about 900 K. At the other end, the condenser has to
run a little warmer than the cooling water at the site, so around 300 to
320 K. With those numbers the Carnot limit is:

$$
\eta = 1 - \frac{310}{900} = 0.656 = 66\%
$$

**The real plant achieves 40% against a theoretical ceiling of 66%.**
That gap is not all engineering sloppiness. Part of it is that the water
has to be warmed from the condenser's temperature up to the boiler's
every time around, so much of the heat goes in at temperatures far below
900 K.

## What is the coefficient of performance of a refrigerator?

Everything reverses for a refrigerator, and the number that matters
there is the coefficient of performance.

**A refrigerator or heat pump is a heat engine run backwards. Its
coefficient of performance is the useful cooling delivered, or the heat
delivered at the hot end, divided by the work put in.**

For an ideal Carnot refrigerator:

$$
\text{COP} = \frac{Q_C}{W} = \frac{T_C}{T_H - T_C}
$$

**Here is the worked example.** A domestic refrigerator has a
cold compartment at 273 K and a room at 293 K:

$$
\text{COP} = \frac{273}{293 - 273} = \frac{273}{20} = 13.7
$$

**That means a perfect refrigerator could move 13.7 joules of heat out
of the cold compartment for every joule of electricity it consumes.** A
real one manages two or three. That is not magic, and it is not a
violation of the second law: the room receives 14.7 joules for every
joule of work put in, and the room's entropy increases, so the second
law is satisfied.

That is the general shape of it. **A heat pump is more efficient
than electric heating for the simple reason that it delivers the heat
it takes from the air plus the heat it makes from the electricity.**

## What is Carnot's theorem?

Last comes the theorem that ties it together.

**Carnot's theorem states that no heat engine operating between two
given temperatures can be more efficient than a reversible engine
operating between those same temperatures.**

The practical reading of that is important. **It means that
improving a power station's efficiency is bounded.** You can make
better boilers, better turbines, better condensers, better materials,
and you can recover more of the waste heat. You will keep climbing
toward the Carnot limit, and you will never reach it.

That is a strange thing to accept in an age that expects
engineering to solve everything. It is a reminder that the second
law is not a technological constraint but a structural feature of how
energy behaves. It is also a reminder of how much room there is:
a plant running at 40% against a ceiling of 66% still has a factor of
1.65 available, and there is a real effort in industry to capture some
of it.

## Your turn

**A Carnot engine works between 500 K and 250 K. What is its
efficiency?** $1 - 250/500 = 0.50$, so 50%.

**A Carnot engine takes in 1000 J per cycle from a reservoir at 800 K
and rejects 400 J to a reservoir at 300 K. Is this possible?**
$\eta = 1 - 300/800 = 0.625$, and $W = 1000 - 400 = 600$ J, which is
60%. $Q_C/T_C = 400/300 = 1.333$ while $Q_H/T_H = 1000/800 = 1.25$. The
two do not match, so the cycle is not reversible and this cannot be a
Carnot engine. A real engine could do it, because 60% is below the 62.5%
limit.

**How can a refrigerator move more energy as heat than it uses as
electricity?** Because it pumps heat that already exists, and moving
heat takes less energy than making it. Nothing appears from nowhere: the
heat delivered to the room is the heat taken from inside plus the
electricity used.

**An engine works between 900 K and 300 K and achieves 45% of the
Carnot limit. What is its actual efficiency?** The Carnot limit is
$1 - 300/900 = 66.7\%$, so the actual efficiency is $0.45 \times 66.7\% =
30\%$.

**Why must a real engine have a lower efficiency than the Carnot
limit?** Because the real cycle is not reversible. There is friction,
there is heat loss, and there is a finite temperature difference
across which heat flows, and each of those generates entropy.

## What to take away

The Carnot cycle is the ideal engine. Its efficiency is
$1 - T_C/T_H$ with the temperatures in kelvin, and no engine can beat that number. Every real power station sits below it, at 32% to
49% for coal, because the working fluid has to be heated up and cooled
down again every cycle. The same cycle run backwards is a
refrigerator, and it is why a heat pump delivers more heat than the
electricity it consumes.
