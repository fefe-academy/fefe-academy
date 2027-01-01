---
title: "Engines, Refrigerators and Heat Pumps: Problems"
level: 4
subject: physics
unit: "F"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "All three are the same machine: two temperatures, two heats and some work. Learn one drawing and one balance, and the problems solve themselves."
---
In 1926, Albert Einstein read in the newspaper about a family in Berlin who had died in their sleep. Poisonous gas had leaked from the pump of their refrigerator. He said to his friend Leo Szilard that there had to be a better way, and for the next few years, the most famous physicist in the world designed refrigerators. They got more than forty patents. Hardly any were ever built, because a harmless gas was found soon after. But the problem they worked on is the one you're going to solve here: how to move heat from a cold place to a warm one, and what it costs.

## One drawing for all three

Draw a hot reservoir at $T_h$ on top, a cold one at $T_c$ below and the machine in between. Three arrows are enough: the heat $Q_h$ at the hot side, the heat $Q_c$ at the cold side and the work $W$. I'll take all three as positive numbers, and the drawing shows which way they go. What comes in has to go out:

$$
Q_h = Q_c + W
$$

![Three diagrams side by side, each with a hot reservoir above and a cold one below. In the engine heat flows down and work comes out. In the refrigerator and the heat pump work goes in and heat is pushed up, and the useful arrow is highlighted in each.](/figures/three-machines.svg)

The machines differ only in **what you want** and **what you pay for**. Divide the first by the second, and you have the number that judges them.

| Machine | You want | You pay | Ratio | Best possible |
|---|---|---|---|---|
| engine | $W$ | $Q_h$ | $\eta = \frac{W}{Q_h}$ | $1 - \frac{T_c}{T_h}$ |
| refrigerator | $Q_c$ | $W$ | $\text{COP}_r = \frac{Q_c}{W}$ | $\frac{T_c}{T_h - T_c}$ |
| heat pump | $Q_h$ | $W$ | $\text{COP}_h = \frac{Q_h}{W}$ | $\frac{T_h}{T_h - T_c}$ |

An efficiency is always below 1. A COP is usually above it, and there's no magic in that. You don't *make* the heat with electricity. You only pay for its transport.

## An engine

**Example 1.** A power plant takes in 2,000 MW of heat at 800 K and gives off 1,200 MW to a river at 300 K. How good is it, and how good could it be?
- $W = 2{,}000 - 1{,}200 = 800$ MW, so $\eta = 0.40$.
- At best $1 - \frac{300}{800} = 0.625$. It reaches 64% of what's possible.
- The river carries 60 m³ of water per second. It gets warmer by $\Delta T = \frac{1.2 \times 10^9}{60{,}000 \times 4{,}180} = 4.8$ K. The fish notice that.

## A refrigerator

**Example 2.** A freezer at −18 °C stands in a kitchen at 24 °C. Through its walls and its door, 60 W of heat leak in. What does it cost to run?

In kelvins: 255 and 297. At best, $\text{COP}_r = \frac{255}{42} = 6.1$. Real ones get about a third of that, 2.0. So it needs $\frac{60}{2.0} = 30$ W of electricity, day and night. That's 263 kWh a year. And out of the back come $60 + 30 = 90$ W. So **an open refrigerator warms the kitchen**. It takes heat from the front and gives it back at the rear, with the electricity on top.

## A heat pump

**Example 3.** A house needs 8.0 kW of heat on a day at 0 °C. A heat pump warms the water for the floor to 35 °C. At best, $\text{COP}_h = \frac{308}{35} = 8.8$, and a good real one has 4.4. It uses $\frac{8.0}{4.4} = 1.8$ kW and takes the other 6.2 kW out of the cold air.

With old radiators that need 60 °C, the best value falls to $\frac{333}{60} = 5.6$ and the real one to about 2.8. The smaller the step in temperature, the less it costs. That's the most important sentence in this subject.

What about burning gas in a power plant and then running the pump with the electricity? One unit of gas makes 0.55 units of electricity, and with a COP of 4.4, those bring 2.4 units of heat into the house. Burning the gas in the basement would give less than one.

![A graph of the best possible COP of a heat pump against the temperature difference. The curve falls steeply, with points marked for floor heating at thirty-five kelvins and old radiators at sixty.](/figures/cop-step.svg)

## Is it possible at all?

The second law is a lie detector. An inventor offers you an engine that takes 1,000 J at 500 K, gives off 500 J at 300 K and delivers 500 J of work. The balance is right. But the highest efficiency is $1 - \frac{300}{500} = 0.40$, and he claims 0.50. You can also see it from the entropy:

$$
\Delta S = -\frac{Q_h}{T_h} + \frac{Q_c}{T_c} = -2.0 + 1.67 = -0.33 \text{ J/K}
$$

The entropy of the world would go down. Keep your money.

## Your turn

**What's the energy balance for all three machines?** $Q_h = Q_c + W$, with all three taken as positive.

**Why can the COP be larger than 1?** Because the work only moves the heat and doesn't make it. Most of the heat comes from the cold side.

**You leave the refrigerator open in a closed kitchen. Does it get cooler?** No, warmer. It gives off at the back all the heat it takes in, plus the electricity that it uses.

**What makes a heat pump cheaper to run?** A small difference in temperature between the source and the heating water.

**How do you check if an engine that somebody offers you is possible?** Compare its efficiency with $1 - \frac{T_c}{T_h}$, or calculate the total change in entropy, which mustn't be negative.

## What to take away

Engines, refrigerators and heat pumps share one balance, $Q_h = Q_c + W$. They're judged by what you want divided by what you pay: $\frac{W}{Q_h}$, $\frac{Q_c}{W}$ or $\frac{Q_h}{W}$. The best values depend only on the two temperatures in kelvins. A pump works best over a small difference, an engine over a large one. If a claim beats those limits, it's false.
