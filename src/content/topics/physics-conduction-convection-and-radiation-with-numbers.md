---
title: "Conduction, Convection and Radiation with Numbers"
level: 3
subject: physics
unit: "F"
order: 8
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Heat leaves your house in three ways at once. Learn to put a number on each of them, and to see where a little insulation saves the most."
---
It's a winter night, and the heating is running. Put your hand on the window, and it's cold. Hold it near the ceiling, and it's warm up there. Stand in front of the fire, and your face burns while your back freezes. In one room you've just met the three ways in which heat travels. They follow different rules, and if you know them, you know where your money is going.

## What moves heat?

A difference of temperature. Heat flows by itself from hot to cold, and never the other way. It stops when both are equal. What we measure is the **heat flow**, $P$: the joules that go across each second, in watts.

## How does conduction work?

The particles pass the energy on by bumping into their neighbors. They stay where they are. It's how the handle of a spoon gets hot. Through a wall or a window, the flow is

$$
P = k\,A\,\frac{\Delta T}{d}
$$

A large area and a big difference let more through. A thick layer lets less through. $k$ is the **thermal conductivity** of the material.

| Material | $k$ (W/(m·K)) |
| --- | --- |
| copper | 400 |
| steel | 50 |
| glass | 0.8 |
| brick | 0.7 |
| wood | 0.15 |
| wool, foam | 0.035 |
| air that stands still | 0.025 |

Look at the last two lines. Wool isn't warm. It's good at **keeping air from moving**, and still air is one of the best insulators there is. Feathers, fur, snow and double windows all use the same trick.

**Example 1.** A brick wall of 12 m² is 0.25 m thick. Inside it's 20 °C, and outside 0 °C. How much heat gets through?

$$
P = 0.7 \times 12 \times \frac{20}{0.25} = 672 \text{ W}
$$

Now put 8 cm of foam on it. Ignore the brick, which hardly matters anymore: $P = 0.035 \times 12 \times \frac{20}{0.08} = 105$ W. Over six times less, with a hand's width of foam.

So 8 cm of foam do the work of a brick wall 1.6 m thick.

## And convection?

In liquids and gases, the warm part expands, gets lighter and **rises**, and colder fluid sinks to take its place. It carries its energy along. A current like that turns in every pot of soup, in every room with a radiator, in the sea and in the wind.

![A room in winter. Heat is conducted through the wall, warm air rises above the radiator and sinks at the window in a loop, and straight arrows of radiation go from the fire to a person.](/figures/threeways.svg)

There's no simple formula for it, because it depends on the shape and on the wind. But one number helps. To warm one cubic meter of air by one degree takes about 1,200 J.

**Example 2.** A room of 50 m³ is aired once an hour in winter. The air comes in at 0 °C and has to be heated to 20 °C. How much is that in watts?

$$
P = \frac{50 \times 1{,}200 \times 20}{3{,}600} = 333 \text{ W}
$$

It's as much as half of that brick wall. So open the window wide for five minutes and then close it. Don't leave it ajar all day.

## And radiation?

Every body gives off electromagnetic waves, even in empty space. That's how the heat of the Sun gets here. The power grows with the **fourth power** of the absolute temperature:

$$
P = \sigma\,A\,T^4
$$

Twice the temperature, in kelvin, gives **sixteen** times the power.

**Example 3.** Your skin is at 33 °C, or 306 K, and it has about 1.7 m². The walls are at 20 °C, 293 K. They radiate back at you. What do you lose?

$$
P = 5.67 \times 10^{-8} \times 1.7 \times (306^4 - 293^4) = 135 \text{ W}
$$

You lose as much as a strong light bulb gives, without moving a finger. That's why you feel cold near a big cold window even if the air is warm. And it's why an emergency blanket is silver. It sends your own radiation back to you.

## How do you beat all three at once?

Look inside a thermos. It has two walls of glass or steel with a **vacuum** between them. No particles, no conduction and no convection. The walls are **silvered**, so there's hardly any radiation. What gets out goes through the stopper. Coffee stays hot in there for a day, and ice stays ice, because it doesn't know which way it's supposed to keep the heat.

## Where should you begin at home?

Compare the numbers. The worst offenders have a large area, a thin layer or a high $k$: single windows, then the roof, then the walls. A single window of 2 m² can lose as much as 10 m² of insulated wall. Changing it pays for itself in a few winters.

## Your turn

**What does every flow of heat need?** A difference of temperature.

**Why does a wool sweater keep you warm?** It traps air and keeps it from moving, and still air conducts very badly.

**A wall is made twice as thick. What happens to the heat that gets through?** It's halved.

**Why can't convection happen in a solid?** Because its particles can't move from place to place.

**Which temperature do you use in the formula for radiation?** The absolute one, in kelvin.

## What to take away

Heat flows from hot to cold. Conduction: $P = k A \Delta T/d$, so use thick layers of still air or foam. Convection: warm fluid rises and carries heat along. Radiation: it crosses empty space and grows with $T^4$, in kelvin. A thermos blocks all three.
