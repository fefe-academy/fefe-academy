---
title: "Power and Efficiency"
level: 4
subject: physics
unit: "E"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Engines, elevators, cyclists and wind turbines. How fast energy is delivered, how much is lost on the way, and what limits the top speed."
---
A lightning flash can carry about a billion joules. It sounds like enough to supply a city. But a billion joules are only 280 kWh, what one household uses in a month. What makes lightning terrible isn't its energy, but the fact that it delivers it in less than a thousandth of a second. In many questions of real life, the important thing isn't how much energy there is but how quickly it arrives.

## What is power, exactly?

It is the rate at which work is done:

$$
P_{\text{avg}} = \frac{W}{\Delta t} \qquad P = \frac{dW}{dt} = \vec{F}\cdot\vec{v} = Fv\cos\theta
$$

The second form comes from $dW = \vec{F}\cdot d\vec{r}$, dividing by $dt$. The average power uses the average velocity, and the instantaneous power uses the velocity of the moment. In a car that accelerates with constant force, the power grows with the speed, so the final value is double the average.

**Problem 1.** An elevator of 1,200 kg starts from rest and reaches 3 m/s in 2 s going up. Find the tension of the cable, the average power and the power at the end.

$a = 1.5$ m/s². $T = 1{,}200 \times 11.3 = 13{,}560$ N. $\Delta y = 3$ m, $W = 40{,}680$ J, average 20.3 kW. At $t = 2$ s: $P = 13{,}560 \times 3 = 40.7$ kW. Then, at constant speed, $T = 11{,}760$ N and $P = 35.3$ kW. The motor must be chosen for the worst moment.

## What decides the top speed?

At top speed there is no acceleration, so the force of the engine equals the resistance. For a car at high speed, that is mostly the air:

$$
F_{\text{air}} = \frac{1}{2}C\rho A v^2 \quad \Rightarrow \quad P = Fv \propto v^3
$$

**Problem 2.** A car has $C = 0.30$ and $A = 2.2$ m², $\rho = 1.2$ kg/m³, and a rolling resistance of 200 N. (a) What power does it need at 100 and at 130 km/h? (b) How much more energy per kilometer?

$F_{\text{air}} = 0.396v^2$. At 27.8 m/s: $306 + 200 = 506$ N, and 14.0 kW. At 36.1 m/s: $516 + 200 = 716$ N, and 25.9 kW. The energy per kilometer is simply the force times 1,000 m: 0.51 and 0.72 MJ, 42% more. You arrive sooner and pay for it.

**Problem 3. Up the hill.** The same car, of 1,300 kg, has 60 kW at the wheels. How steep a hill can it climb at 90 km/h? $F = \frac{60{,}000}{25} = 2{,}400$ N. The air and the wheels take $248 + 200 = 448$ N. What remains for the weight is 1,952 N: $\sin\theta = \frac{1{,}952}{12{,}740} = 0.153$, a slope of about 15%. To climb a steeper one, it has to go more slowly. That is what low gears are for. With the same power, less speed means more force.

## What is efficiency?

$$
\eta = \frac{P_{\text{out}}}{P_{\text{in}}}
$$

When several machines work one after another, their efficiencies are **multiplied**.

![A chain of three machines drawn as an arrow that gets narrower at each step, with side branches for the heat lost in each one.](/figures/efficiency.svg)

**Problem 4.** A power plant with 40%, a grid with 93%, and an electric car with 85%: $0.40 \times 0.93 \times 0.85 = 0.316$. Of 100 J of fuel, 32 reach the wheels. A gasoline car gets about 25. If the electricity comes from the wind, the comparison changes completely.

**Problem 5. The hydroelectric plant.** 80 m³/s of water fall 50 m, with an efficiency of 88%. $P = 0.88 \times 80{,}000 \times 9.8 \times 50 = 34.5$ MW. With 400 W for each home on average, it supplies 86,000 homes.

## What about the wind?

The air that crosses a turbine of area $A$ in one second fills a cylinder of length $v$, with a mass $\rho Av$. Its kinetic energy per second is

$$
P_{\text{wind}} = \frac{1}{2}\rho A v^3
$$

Again a **cube**. With twice as much wind there is eight times the power. That is why the choice of the place matters more than the machine.

**Problem 6.** Blades of 50 m, wind of 10 m/s, and 42% of use. $A = 7{,}854$ m². $P_{\text{wind}} = \frac{1}{2} \times 1.2 \times 7{,}854 \times 1{,}000 = 4.7$ MW. The turbine gives 2.0 MW. With 7 m/s it would give 0.68 MW.

No turbine can take **all** the energy, since the air would have to stop behind the blades and wouldn't let more air pass. The limit, found by Albert Betz, is 59%.

## Your turn

**What is the difference between average and instantaneous power?** The average divides the total work by the time. The instantaneous one is the force times the velocity at that moment.

**Why does a car's fuel use rise so much with speed?** The air resistance grows with the square of the speed, and the work per kilometer grows with that force.

**Why do you change to a low gear to climb a steep hill?** The engine has a limited power, $P = Fv$. At a lower speed, the wheels can push with more force.

**Three machines in a row have efficiencies of 90%, 80% and 50%. What is the total?** $0.9 \times 0.8 \times 0.5 = 36\%$. The efficiencies are multiplied.

**What happens to the power of the wind if its speed triples?** It becomes 27 times as large, because it depends on the cube of the speed.

## What to take away

Power is how fast energy is delivered: work divided by time, or $\vec{F}\cdot\vec{v}$ at an instant. At top speed the force of the engine equals the resistance. Since the air pushes with $v^2$, the power needed grows with $v^3$, and so does the power of the wind. The efficiency compares what comes out with what goes in, and for machines in a row you multiply. With a limited power, more force means less speed.
