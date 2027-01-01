---
title: "Heterogeneous Equilibria: When a Solid Takes Part"
level: 5
subject: chemistry
unit: "F"
order: 4
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A solid doesn't appear in the equilibrium constant, no matter how much of it there is. That makes some problems very short, and it may explain the air of Venus."
---
Nobody has ever stood on Venus. It's 460 °C there, and the air is pure carbon dioxide at ninety times the pressure of ours. In 1952, the chemist Harold Urey wondered where such a number comes from. He took two of the most common minerals, limestone and quartz, and asked at what pressure they'd be in balance with carbon dioxide at a given heat. When the first probes finally measured the temperature and the pressure down there, people put them into that calculation. The result came out close to what the instruments showed. Chance? Nobody knows to this day.

## Why does the solid stay out?

Heat limestone in a closed vessel:

$$
\mathrm{CaCO_3(s) \rightleftharpoons CaO(s) + CO_2(g)}
$$

You could write $K = \frac{[\mathrm{CaO}][\mathrm{CO_2}]}{[\mathrm{CaCO_3}]}$. But what's the "concentration" of a solid? A liter of limestone holds 27 mol, whether it's a crumb or a mountain. It's a constant. So we put it into $K$ and are left with

It says something astonishing. At a given temperature, there's only **one** pressure at which the three can live together. Put in more limestone, and the pressure stays. Make the vessel larger, and some more of it breaks up, until the pressure is the same again.

![Three closed vessels of different size with different amounts of limestone at the same temperature. All three pressure gauges show the same number.](/figures/same-pressure.svg)

The surface doesn't matter either. Twice as much surface sends out twice as many molecules, but it also catches twice as many.

**Example 1.** At 800 °C, $K_p = 0.22$ atm. You put 20.0 g of $\mathrm{CaCO_3}$ into a 10.0 L vessel without air. How much of it breaks up? $n = \frac{0.22 \times 10.0}{0.082 \times 1{,}073} = 0.0250$ mol, so 2.5 g. 17.5 g stay. And with only 2.0 g? Then **all** of it is gone, and the pressure reaches only 0.18 atm. There's no equilibrium, since one of the partners is missing. Always check that.

In an open kiln, the wind carries the $\mathrm{CO_2}$ away. It never reaches 0.22 atm, and the reaction goes to the end.

## Two gases from one solid

**Example 2.** $\mathrm{NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)}$, $K_p = 0.108$ atm² at 25 °C.
- **From the solid alone:** both gases have the same pressure $x$. $x^2 = 0.108$, $x = 0.329$ atm. Total: 0.66 atm.
- **With 0.50 atm of $\mathrm{NH_3}$ already there:** $(0.50 + x)x = 0.108$, $x = 0.164$ atm. Less of the solid breaks up. It's the same thing as the common ion with salts that hardly dissolve, and they're heterogeneous equilibria too.

## Gas in, gas out

**Example 3.** $\mathrm{C(s) + CO_2(g) \rightleftharpoons 2\,CO(g)}$, at 1,000 K $K_p = 1.9$ atm. $\mathrm{CO_2}$ at 1.0 atm is led into a closed vessel with plenty of carbon. Write the table with pressures: $1.0 - x$ and $2x$.

$$
\frac{4x^2}{1.0 - x} = 1.9 \quad\Rightarrow\quad 4x^2 + 1.9x - 1.9 = 0 \quad\Rightarrow\quad x = 0.49
$$

$\mathrm{CO_2}$: 0.51 atm, $\mathrm{CO}$: 0.98 atm, total 1.49. And Le Chatelier? Press it together, and it goes to the side with fewer molecules of **gas**. Only the gases count, one against two.

![A glowing bed of coal. Carbon dioxide enters from below and comes out at the top partly as carbon monoxide, with the two pressures written next to it.](/figures/carbon-monoxide.svg)

## Water in crystals, and the weather

$$
\mathrm{CuSO_4\cdot 5H_2O(s) \rightleftharpoons CuSO_4\cdot 3H_2O(s) + 2\,H_2O(g)} \qquad K_p = P_{\mathrm{H_2O}}^2
$$

Each pair of hydrates has its own water vapor pressure. If the air is drier than that, the crystal crumbles into powder. If it's more humid, it takes water back. Washing soda, $\mathrm{Na_2CO_3\cdot 10H_2O}$, loses its water at 25 °C as soon as the humidity is below about 70%. Some substances pull water from the air so strongly that they lie in a puddle of their own after an hour. In the little bags in a shoebox, that's just what they're for.

Even **boiling** fits in here: $\mathrm{H_2O(l) \rightleftharpoons H_2O(g)}$, $K_p = P_{\mathrm{H_2O}}$. The vapor pressure is an equilibrium constant.

## Back to Venus

$$
\mathrm{CaCO_3 + SiO_2 \rightleftharpoons CaSiO_3 + CO_2}
$$

$\Delta H^\circ = 89.5$ kJ and $\Delta S^\circ = 161$ J/K. At 735 K: $\Delta G^\circ = 89.5 - 118.3 = -28.8$ kJ, and

$$
K_p = e^{\frac{28{,}800}{8.31 \times 735}} = 112 \text{ atm}
$$

The probes measured about 90. For three solids on a planet that nobody has dug into, that's quite something. At the 15 °C of the Earth, the same calculation gives $10^{-8}$ atm. So on our planet, the rocks have swallowed the carbon dioxide.

## Your turn

**Why doesn't a pure solid appear in the equilibrium constant?** Its concentration is fixed, no matter how much there is.

**You add more $\mathrm{CaCO_3}$ to a vessel in equilibrium. What happens to the pressure?** Nothing.

**You double the volume of the vessel at constant temperature. What happens to the pressure in the end?** It's the same again, because more of the solid breaks up, as long as some is left.

**What do you have to check before you use $K_p = P_{\mathrm{CO_2}}$?** That all the solids are really present, so that there is an equilibrium.

**Which substances count when you apply Le Chatelier to a change in pressure?** Only the gases.

## What to take away

Pure solids and liquids don't appear in $K$, but they have to be there. A solid that gives off one gas has a fixed pressure at each temperature. With two gases, multiply their pressures, and a gas that's already there holds back the reaction. Changing the amount or the surface of a solid changes nothing. For pressure, count only the moles of gas.
