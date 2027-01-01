---
title: "Phase Diagrams with One Component"
level: 5
subject: geology
unit: "C"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A map with pressure and temperature that tells you whether you're going to have ice, water or steam, diamond or pencil lead. Learn to walk around it."
---
Put a wire with weights over a block of ice. The wire goes all the way through, and the block is still whole. Cook a potato on top of Mont Blanc, and it stays hard even if you boil it for an hour. In your kitchen, dry ice disappears without leaving a puddle. All these are places on a map. It has no rivers or towns. It has pressure on one axis and temperature on the other. If you know where you are, you know what there is.

## How is it read?

- **Phase**: a uniform part, with its own properties: solid, liquid, gas. Also **two different solids**, like graphite and diamond.
- **Component**: the least number of substances you need to describe it. Here one: $\mathrm{H_2O}$, $\mathrm{SiO_2}$, C.

![The diagram of water: three regions, solid, liquid and vapor, with the lines between them, the triple point and the critical point. The line between ice and water leans to the left.](/figures/phase-water.svg)

**In a region**, there's one phase. **On a line**, two living together. At the **triple point**, three.

- **Fusion line** (solid–liquid).
- **Vaporization line** (liquid–vapor), which ends at the **critical point**. Beyond it you can't tell liquid from gas: **supercritical fluid**.
- **Sublimation line** (solid–vapor).

**The numbers for water.** Triple point 0.01 °C and 0.006 atm. Critical, 374 °C and 218 atm.

## Gibbs's phase rule

How many things can you change without a phase disappearing?

$$
F = C - P + 2
$$

With $C = 1$: in a region, $F = 2$, you can move as you like. On a line, 1: if you choose the pressure, the temperature is decided. At the triple point, 0: it can't be moved. That's why it was used to define the kelvin.

## Why is ice odd?

In almost all substances the fusion line leans to the **right**: with more pressure, the solid wins, since it's denser. Ice is **less** dense than water. Squeeze it, and it melts: the line leans to the **left**.

$$
\frac{dp}{dT} = \frac{\Delta H}{T\,\Delta V}
$$

**Problem 1.** For ice, $\Delta H = 334$ kJ/kg and $\Delta V = -9.05 \times 10^{-5}$ m³/kg. $\frac{dp}{dT} = \frac{334{,}000}{273 \times (-9.05 \times 10^{-5})} = -1.35 \times 10^7$ Pa/K. So 134 atm to go down 1 °C. Under 3 km of glacier, 27 MPa: it melts at −2 °C. That's how it slides. An ice skater, on the other hand, reaches barely 0.3 °C: skates slide for other reasons.

**Problem 2. The potato.** At 4,800 m there's 0.55 atm, and water boils at 84 °C. It can't get any hotter.

## In rock

**Carbon.** Graphite outside, diamond at over some 4 or 5 GPa, more than 150 km down.

$$
p_{\min} \approx 1.9 + 0.0028\,T
$$

**Problem 3.** At 1,100 °C: 5.0 GPa. With 0.032 GPa per km: 156 km. Then why doesn't the diamond in a ring turn into pencil lead? It would like to. It's **metastable**: at room temperature the atoms can't move. It needs to come up **quickly**, in hours, in an odd volcano, a **kimberlite**. If it came up slowly, we'd never have seen one.

**Aluminum silicate**, $\mathrm{Al_2SiO_5}$. Three minerals with the same formula:

![Diagram with three regions, kyanite at high pressure, andalusite at low pressure and sillimanite at high temperature, which meet at a triple point.](/figures/al2sio5.svg)

- **Kyanite**, blue: high pressure.
- **Andalusite**: low pressure.
- **Sillimanite**: high temperature.

They meet at 500 °C and 0.38 GPa. Find one in a schist and it tells you what it's been through. It's a thermometer and a barometer that somebody left switched on for 300 million years.

**Silica**: quartz; **coesite**, from 2 to 3 GPa; **stishovite**, from 8 or so. The last two are found where a meteorite has fallen. That's how Eugene Shoemaker proved, in 1960, that the great hole in Arizona wasn't a volcano.

**Olivine** squeezes itself up at 410 km and at 660. That's why seismic waves suddenly speed up there. The boundaries inside the mantle aren't changes of substance but **of phase**.

## Your turn

**What do the lines of a phase diagram show?** The pairs of pressure and temperature at which two phases can exist together in equilibrium.

**What happens at the triple point?** Three phases live together in equilibrium, and that's only possible at one exact pressure and temperature.

**Why does the fusion line of water lean to the left?** Ice takes up more room than water, so pressure favors the liquid and lowers the melting point.

**What does metastable mean?** That another phase would be more stable, but the change is so slow that the present one remains.

**What does it tell a geologist to find kyanite in a rock?** That it formed or was changed at high pressure, deep in the crust.

## What to take away

A phase diagram is a map of pressure and temperature. In each region there's one phase, on each line two and at the triple point three. The rule $F = C - P + 2$ says how much can be varied. With more pressure the denser phase wins: ice melts, graphite turns to diamond. Minerals with the same formula, such as kyanite, andalusite and sillimanite, tell of the depth and heat that a rock has been through. Some last outside their region because they're metastable.
