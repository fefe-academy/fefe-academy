---
title: "Walls and Windows: Heat Loss and Thermal Resistance"
level: 4
subject: physics
unit: "F"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Heat flows through a wall almost the way current flows through a wire. Add up the resistances, and you know what a house costs to heat."
---
Walk down a street on a snowy morning and look at the roofs. Most of them are white. But one is bare and dripping, with a thin line of steam over it. Nobody is home there to sweep the roof. The heat is coming through from below, and its owner is warming the sky. You can read a whole street like that, and you don't need an invoice to know who pays the highest bill.

## How much heat gets through?

Heat flows from warm to cold, all by itself. How much passes through a wall every second depends on four things: its area $A$, its thickness $L$, the difference in temperature, and the material.

$$
P = \frac{\lambda A\,\Delta T}{L}
$$

The number $\lambda$ is the **thermal conductivity**.

| Material | $\lambda$ in W/(m·K) |
|---|---|
| copper | 400 |
| steel | 50 |
| concrete | 1.7 |
| glass | 1.0 |
| brick | 0.6 |
| wood | 0.15 |
| fiberglass, foam | 0.035 |
| still air | 0.026 |

Look at the last row. Air insulates better than anything else in the table, if it can't move. Fiberglass, feathers, wool and foam are all just ways to keep air from moving.

**Example 1.** A brick wall of 20 m², 25 cm thick, with 20 °C inside and 0 °C outside: $P = \frac{0.6 \times 20 \times 20}{0.25} = 960$ W. That's an electric heater that never goes off, for one wall.

## The trick with resistance

Write the formula a different way: $P = \frac{\Delta T}{R}$ with $R = \frac{L}{\lambda A}$. Does that look familiar? It's Ohm's law. The temperature difference is the voltage, the flow of heat is the current, and $R$ is the **thermal resistance**.

$$
R = \frac{L}{\lambda A} \qquad\qquad P = \frac{\Delta T}{R}
$$

So everything you know about circuits comes free. **Layers one behind the other** are in series: the same heat goes through all of them, and the resistances add up. **A window in a wall** is in parallel: both have the same temperature difference, and the flows add up.

![A wall of brick, foam and plaster with the temperature drawn through it as a broken line. It falls a little in the brick and the plaster and steeply in the foam. Below it, three resistors in series.](/figures/wall-layers.svg)

**Example 2.** Add 10 cm of foam to the wall from before.
- Brick: $R_1 = \frac{0.25}{0.6 \times 20} = 0.0208$ K/W
- Foam: $R_2 = \frac{0.10}{0.035 \times 20} = 0.143$ K/W
- Together 0.164 K/W, and $P = \frac{20}{0.164} = 122$ W.

It's an eighth of what it was. And the brick, two and a half times as thick, makes up only one eighth of the resistance.

**What's the temperature between the layers?** It drops in proportion to the resistance. In the brick, $\Delta T = P R_1 = 122 \times 0.0208 = 2.5$ K. If the foam's outside, the whole brick wall stays warm, at more than 17 °C. Put the foam inside, and the brick is at 2.5 °C at most, and water condenses where they meet. That's why insulation belongs on the outside.

## Why aren't windows even worse?

**Example 3.** A pane of 2.0 m², 4 mm thick: $R = \frac{0.004}{1.0 \times 2.0} = 0.002$ K/W. At 20 K that would be $P = 10{,}000$ W. No window in the world does that. What's missing?

On each side of the glass clings a thin layer of still air, and the heat has to get through that as well. For one square meter, it's about 0.13 K·m²/W inside and 0.04 outside. For our window: $R = \frac{0.13 + 0.04}{2.0} + 0.002 = 0.087$ K/W, so 230 W. Nearly all of the resistance comes from the air, and hardly any from the glass. So a thicker pane is no use at all. A second pane with 16 mm of gas in between is. It brings another 0.35 K·m²/W or so, and the window is down to about 75 W.

Builders quote the **U-value**, the heat for one square meter and one kelvin. A single pane has 5.7 W/(m²·K), a modern triple one 0.8. The smaller it is, the better.

![A single pane and a double pane with layers of still air drawn on both sides, and bars below that compare the heat they let through.](/figures/window-panes.svg)

## A whole house in winter

**Example 4.** A house loses 180 W for every kelvin of difference, through walls, roof, windows and drafts. In a winter of 150 days, it's 15 K colder outside on average. Energy: $180 \times 15 \times 150 \times 24 = 9{,}720$ kWh. At \$0.10 each, that's \$972. Turn the thermostat down by one kelvin, and you save a fifteenth of it, \$65.

And how fast does it cool down when the heat goes off? If the house holds $C = 4.0 \times 10^7$ J/K, the difference to the outside falls off like the charge in a discharging battery, with the time constant $\tau = RC = \frac{4.0 \times 10^7}{180} = 2.2 \times 10^5$ s, or 62 hours. In an old stone house it's days, and in a tent it's minutes.

## Your turn

**What plays the part of voltage and of current in heat flow?** The temperature difference and the heat that flows per second.

**A wall has three layers. How do you find its thermal resistance?** Add the resistances of the layers, because the same heat flows through all of them.

**Why do feathers keep you warm?** They hold still air, and still air conducts heat very badly.

**In which layer of a wall does the temperature drop the most?** In the one with the greatest resistance, so in the insulation.

**Why doesn't a thicker pane of glass help much?** Almost all the resistance of a window comes from the layers of still air on both sides, and not from the glass.

## What to take away

The heat flowing through a wall is $P = \frac{\Delta T}{R}$, with $R = \frac{L}{\lambda A}$ for each layer. Layers in a row add their resistances, and parts side by side add their flows. The temperature drops most in the layer that insulates best. Still air is what insulates in wool, foam and double windows.
