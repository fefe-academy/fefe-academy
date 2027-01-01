---
title: "The Combined Gas Law"
level: 3
subject: chemistry
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "When pressure, volume and temperature all change at once, one equation keeps the accounts. Add the moles to it and you can weigh a gas without seeing it."
---
In 1783 two brothers filled a bag of cloth and paper with hot air, and it rose above the roofs of Annonay with nobody holding it. The king asked for a repeat, with a sheep, a duck and a rooster on board. All three came back alive. The brothers thought that they had discovered a new gas in the smoke. It was only air, warmer than the rest, and with one equation you can calculate how much it lifts.

## What is the law?

$$
\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}
$$

for a fixed amount of gas, with $T$ in **kelvins**. If the amount can change, we need the moles:

$$
PV = nRT
$$

$R = 0.082 \frac{\text{atm}\cdot\text{L}}{\text{mol}\cdot\text{K}}$. Which one do you use? If there is a **before and an after** with the same gas, the first. If they ask for **moles or grams**, the second.

A **standard volume** to have in your head: one mole of any gas at 0 °C and 1 atm takes up $V = \frac{0.082 \times 273}{1} = 22.4$ L. At 0 °C and 1 bar, 22.7 L. It doesn't matter which gas it is. A mole of hydrogen, of 2 g, and a mole of chlorine, of 71 g, fill the same balloon.

## Worked problems

**1. Everything changes.** A gas has 5.0 L at 27 °C and 2.0 atm. It is taken to 127 °C and 4.0 atm. $V_2 = 5.0 \times \frac{2.0}{4.0} \times \frac{400}{300} = 3.33$ L.

A way to avoid mistakes: treat each change as a factor and think which way it goes. More pressure must **shrink** it, so $\frac{2}{4}$. More heat must **swell** it, so $\frac{400}{300}$.

**2. How many moles?** A tank of 50 L of oxygen is at 150 atm and 20 °C. How much oxygen does it hold?

$n = \frac{PV}{RT} = \frac{150 \times 50}{0.082 \times 293} = 312$ mol, 10 kg.

**3. Some of it leaves.** After using it for a while at the same temperature, the tank is at 60 atm. How much has gone? With $V$ and $T$ fixed, $n$ is proportional to $P$: 40% is left. 6.0 kg have been used.

**4. Weigh a gas.** 1.0 L of an unknown gas has a mass of 1.96 g at 0 °C and 1 atm. Which could it be? $n = \frac{1}{22.4} = 0.0446$ mol. $M = \frac{1.96}{0.0446} = 44$ g/mol: $\mathrm{CO_2}$, or perhaps $\mathrm{N_2O}$ or propane, which have the same mass.

**The density of a gas.** Put $n = \frac{m}{M}$ into the law:

$$
d = \frac{m}{V} = \frac{PM}{RT}
$$

![A hot-air balloon with the values of temperature and density of the air inside and outside.](/figures/montgolfier.svg)

**5. The balloon.** Air has an average of 29 g/mol. Outside, at 15 °C: $d = \frac{29}{0.082 \times 288} = 1.23$ g/L. Inside, at 100 °C: $\frac{29}{0.082 \times 373} = 0.948$ g/L. Each cubic meter lifts $1.23 - 0.95 = 0.28$ kg. To raise 400 kg of people, basket and cloth you need $\frac{400}{0.28} = 1{,}430$ m³. That is why they are so big.

**6. Helium.** With 4 g/mol at 15 °C: 0.17 g/L. It lifts 1.06 kg per cubic meter, four times more than hot air. Then why don't we all fly on helium? It is expensive, and it escapes through the smallest pore.

**7. A leak.** A room of 40 m³ has a heater. The air goes from 10 °C to 22 °C at 1 atm, and some of it escapes under the door. What fraction? At constant $P$ and $V$, $n \propto \frac{1}{T}$: $\frac{283}{295} = 0.959$. 4.1% of the air has left, about 2 kg.

### When does the law fail?

An **ideal** gas is made of points that don't attract each other. Real ones have a size and attract each other a little. At high pressure they are packed close, and when it is cold they fly slowly and stick together. Then the law is off, and before long the gas turns into a liquid. Near room conditions the error is usually below 1%.

## Your turn

**When do you use PV = nRT instead of the combined law?** When you need the moles or the mass, or when the amount of gas isn't the same all the time.

**What volume does a mole of any gas take up at 0 °C and 1 atm?** It takes up 22.4 L, whatever the gas is.

**Why does a hot-air balloon rise?** Hot air is less dense than the cold air around it, so the balloon as a whole weighs less than the air it pushes away.

**How can you identify a gas by weighing it?** Measure its mass, volume, pressure and temperature. They give the moles, and mass over moles is the molar mass.

**When does a real gas stop behaving like an ideal one?** At high pressure and low temperature, when the molecules are close together and attract each other.

## What to take away

For the same gas before and after, $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$, and you can think of each change as a factor that makes it swell or shrink. If you need moles, $PV = nRT$. A mole takes up 22.4 L at 0 °C and 1 atm. With the molar mass, the law also gives the density of a gas, $\frac{PM}{RT}$, and the identity of an unknown one. Kelvins always.
