---
title: "Turning Heat into Work, and Work into Heat"
level: 3
subject: physics
unit: "D"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Rub your hands and they get warm. Can heat give you the motion back? See how engines do it, and why they always throw most of it away."
---
In 1798 Benjamin Thompson was watching a cannon being drilled. The metal got so hot that it could boil water, and it went on heating as long as the horses kept turning the drill. Where did so much heat come from? People believed then that heat was a kind of fluid hidden inside bodies. But a fluid would run out. The only thing that never ran out was the motion.

## How much heat does work produce?

James Joule measured it in the 1840s. A weight went down and turned some paddles inside a container of water. The water stirred, and its temperature rose by a fraction of a degree. The work done by the weight always gave the same amount of heat:

$$
4.18 \text{ J of work} \rightarrow 1 \text{ cal of heat}
$$

Heat and work are two ways of passing energy from one body to another. That is why both are measured in joules.

**Example 1. Joule's experiment.** Two weights of 10 kg go down 2 m, twenty times. How much does the temperature of 5 kg of water rise?

$W = 20 \times 20 \times 9.8 \times 2 = 7{,}840$ J. $\Delta T = \frac{7{,}840}{5 \times 4{,}180} = 0.375$ °C. Now you understand why it was hard to measure.

**Example 2. Brakes.** A car of 1,300 kg at 100 km/h stops. Its kinetic energy is $\frac{1}{2} \times 1{,}300 \times 27.8^2 = 502{,}000$ J, and it ends up as heat in four steel discs of 6 kg each. $\Delta T = \frac{502{,}000}{24 \times 450} = 46$ °C each time. On a long descent, if they don't have time to cool, they can reach several hundred degrees.

## Can you turn heat into work?

You can, with a **heat engine**. All of them follow the same plan:

1. They take heat $Q_h$ from a **hot** source, such as a flame.
2. They turn a part of it into work $W$.
3. They give the rest, $Q_c$, to a **cold** source, such as the air or a river.

$$
Q_h = W + Q_c
$$

![A diagram of a heat engine: an arrow of heat comes from a hot source, splits in the engine, and one part leaves as work while the other goes on to a cold source.](/figures/heat-engine.svg)

In a car, burning gasoline heats a gas in a cylinder. The gas expands and pushes a piston, and the piston turns the wheels. The heat that isn't used leaves through the exhaust pipe and the radiator.

### Why don't they use all of it?

Because heat only flows by itself from hot to cold. An engine is like a mill in a river. It takes a part of the energy while the heat flows past. Without somewhere cold to flow to, there is no current and the mill stops. This isn't a defect of the design. It is a law of nature, the second law of thermodynamics.

## How do you measure the efficiency?

$$
\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}
$$

| Machine | Typical efficiency |
| --- | --- |
| steam locomotive | about 6 to 10% |
| gasoline car engine | 25 to 40% |
| nuclear power plant | about 33% |
| combined-cycle gas plant | about 60% |
| electric motor | over 90% (it isn't a heat engine) |

In 1824 Sadi Carnot found the highest efficiency possible between two temperatures, in **kelvins**:

$$
\eta_{\max} = 1 - \frac{T_c}{T_h}
$$

**Example 3.** An engine receives 2,500 J from a source at 500 °C, and gives 1,600 J to the air at 27 °C. $W = 900$ J and $\eta = 36\%$. The maximum would be $1 - \frac{300}{773} = 61\%$. If somebody sells you an engine with 70% between those temperatures, don't buy it.

**Example 4. Fuel.** A liter of gasoline releases about 34 MJ. A car uses 6 L for 100 km, with an efficiency of 25%. The useful work is $6 \times 34 \times 0.25 = 51$ MJ. Divided by 100,000 m, that is an average force of 510 N against the air and the road. The other 153 MJ only heat the street.

## Can you make heat go from cold to hot?

Not by itself, but you can if you pay with work. A refrigerator takes heat from its inside and throws it out behind, so its back is warm. A **heat pump** does the same to heat a house: it takes heat from the cold air outside and brings it in.

With 1 J of electricity it can bring in 3 or 4 J of heat. It isn't creating energy. It moves it from one place to another. An ordinary electric heater gives 1 J of heat for each joule, so the pump uses a third or a quarter of the electricity.

If you leave the refrigerator open to cool the kitchen, the kitchen gets **warmer**. The machine throws out behind all the heat that it takes from the front, plus the work of the motor.

## Your turn

**What did Joule's experiment show?** That a given amount of work always produces the same amount of heat, 1 cal for each 4.18 J. Heat is a form of energy transfer.

**Why does an engine need a cold place?** Heat only flows toward colder places. The engine takes part of it during that flow, so without a cold side nothing moves.

**An engine takes in 800 J and gives out 600 J as heat. What is its efficiency?** The work is 200 J, so $\frac{200}{800} = 25\%$.

**In what units must the temperatures be in Carnot's formula?** In kelvins, because it uses a quotient of temperatures, and only the absolute scale gives the right ratio.

**How can a heat pump give more heat than the electricity it uses?** It doesn't create that heat. It moves it from outside into the house, and the electricity only pays for the transport.

## What to take away

Work can turn completely into heat, 4.18 J for each calorie. The other direction has a limit. An engine takes heat from a hot source, turns a part into work and gives the rest to a cold one. Its efficiency is $W/Q_h$, and never exceeds $1 - T_c/T_h$, with kelvins. With work you can also move heat from cold to hot, as refrigerators and heat pumps do.
