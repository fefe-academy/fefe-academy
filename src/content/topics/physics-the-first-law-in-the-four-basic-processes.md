---
title: "The First Law in the Four Basic Processes"
level: 4
subject: physics
unit: "F"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Constant volume, pressure, temperature, or no heat at all. One law and four cases explain engines, bicycle pumps and clouds."
---
Pump up a bicycle tire quickly and touch the end of the pump. It is hot. There was no flame anywhere. Now let the air out of the tire through the valve, and you will feel that it comes out cold. A gas can change its temperature without anyone heating or cooling it. To understand it you need only one law of accounting and four ways of applying it.

## What does the first law say?

The **internal energy** $U$ of a gas is that of its molecules. There are two ways to change it: heat and work.

$$
\Delta U = Q + W
$$

Here $Q$ is positive if heat **enters**, and $W$ is positive if you do work **on** the gas, when you compress it. Everything that enters is positive. (Some books write $\Delta U = Q - W$, where $W$ is the work that the gas does. It is the same law with the opposite sign for the work.)

When a gas pushes a piston, its volume changes by $dV$, and the work done **on** it is

$$
W = -\int_{V_1}^{V_2} P\,dV
$$

If it expands, $W$ is negative, since the gas spends energy. The size of the work is the **area** under the curve in a $P$–$V$ graph.

### On what does $U$ depend in an ideal gas?

Only on the **temperature**: $\Delta U = nC_V\,\Delta T$, in **any** process, not only at constant volume. For gases with one atom per molecule, such as helium, $C_V = \frac{3}{2}R$. For those with two, such as air, $C_V = \frac{5}{2}R$. And $C_P = C_V + R$, with $R = 8.314$ J/(mol·K).

## What happens in each process?

![A pressure-volume graph with four curves that start at one point: a vertical line at constant volume, a horizontal one at constant pressure, an isotherm, and a steeper adiabat.](/figures/pv-processes.svg)

**Constant volume (isochoric).** The gas can't push. $W = 0$, so $Q = \Delta U$. All the heat goes to raise the temperature. It happens in a closed can on a fire.

**Constant pressure (isobaric).** $W = -P\,\Delta V$, and $Q = nC_P\,\Delta T$. Part of the heat goes into pushing the piston. For that reason it takes more heat to warm a gas at constant pressure: $C_P > C_V$.

**Constant temperature (isothermal).** $\Delta U = 0$, so $Q = -W$. All the heat that enters leaves as work:

$$
Q = nRT\ln\frac{V_2}{V_1}
$$

It comes from the integral of $P = \frac{nRT}{V}$. It has to be done slowly.

**No heat (adiabatic).** $Q = 0$, so $\Delta U = W$. If you compress it, it gets hot, and if it expands, it cools down. It happens when the process is very fast or well insulated. It follows

$$
PV^\gamma = \text{const} \qquad TV^{\gamma - 1} = \text{const} \qquad \gamma = \frac{C_P}{C_V}
$$

| Process | $W$ (on the gas) | $Q$ | $\Delta U$ |
| --- | --- | --- | --- |
| isochoric | 0 | $nC_V\Delta T$ | $nC_V\Delta T$ |
| isobaric | $-P\Delta V$ | $nC_P\Delta T$ | $nC_V\Delta T$ |
| isothermal | $-nRT\ln\frac{V_2}{V_1}$ | $-W$ | 0 |
| adiabatic | $nC_V\Delta T$ | 0 | $nC_V\Delta T$ |

## Worked problems

**Problem 1. The same warming, two ways.** 2 mol of air go from 300 to 400 K. At constant volume: $\Delta U = 2 \times 20.79 \times 100 = 4{,}157$ J $= Q$. At constant pressure, $\Delta U$ is the same, and $Q = 2 \times 29.10 \times 100 = 5{,}820$ J. The difference, 1,663 J, is the work that the gas has done.

**Problem 2. The pump.** Air at 20 °C is compressed quickly to a fifth of its volume. $T_2 = 293 \times 5^{0.4} = 558$ K = 285 °C. In a diesel engine it is compressed to about an eighteenth: $293 \times 18^{0.4} = 931$ K. The fuel catches fire by itself, without a spark.

**Problem 3. Clouds.** When air rises, the pressure drops and it expands without having time to exchange heat. It cools down by about 10 °C for each kilometer, and its water vapor condenses. Each cloud is an adiabatic expansion that you can see.

**Problem 4. A cycle.** 1 mol of helium starts at $10^5$ Pa and 25 L. It is heated at constant volume to $3 \times 10^5$ Pa, expands at constant pressure to 50 L, cools at constant volume to $10^5$ Pa and returns at constant pressure. Find the net work and the efficiency.

The work done **by** the gas in the cycle is the area enclosed: $2 \times 10^5 \times 0.025 = 5{,}000$ J.

Heat enters in the first two stages. With $PV = nRT$ you don't need the temperatures: $Q_1 = \frac{3}{2}V\Delta P = \frac{3}{2} \times 0.025 \times 2 \times 10^5 = 7{,}500$ J, and $Q_2 = \frac{5}{2}P\Delta V = \frac{5}{2} \times 3 \times 10^5 \times 0.025 = 18{,}750$ J. $\eta = \frac{5{,}000}{26{,}250} = 19\%$.

In a complete cycle $\Delta U = 0$, because the gas returns to its starting temperature.

## Your turn

**What are the two ways to increase the internal energy of a gas?** To give it heat or to do work on it, by compressing it.

**Why is $C_P$ greater than $C_V$?** At constant pressure the gas expands as it warms, and part of the heat is spent on that work.

**A gas expands at constant temperature. Where does the energy for its work come from?** From the heat that it takes from its surroundings, because its internal energy doesn't change.

**Why does air get hot when you compress it quickly?** There is no time for heat to leave. All the work you do stays in the gas as internal energy, and its temperature rises.

**What is the change of internal energy of a gas in a complete cycle?** Zero. It returns to the same state, so its temperature and its internal energy are the initial ones.

## What to take away

The internal energy of a gas changes with the heat that enters and the work done on it: $\Delta U = Q + W$. In an ideal gas it depends only on the temperature, so $\Delta U = nC_V\Delta T$ always. At constant volume there is no work, at constant temperature the energy doesn't change, and in an adiabatic process there is no heat. The area under the $P$–$V$ curve is the work, and the area of a cycle is the net work.
