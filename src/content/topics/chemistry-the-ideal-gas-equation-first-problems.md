---
title: "The Ideal Gas Equation: First Problems"
level: 3
subject: chemistry
unit: "D"
order: 5
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One equation links the pressure, volume, temperature and number of moles of any gas. Learn to use it with the right units, to find a molar mass from a weighing, and to know how much air is in a room."
---
How many molecules of air are in the room you're sitting in? It sounds like one of those questions without an answer. But you can measure the room with a tape, read the thermometer on the wall, and look up the pressure in the weather report. And then a line of arithmetic tells you. It doesn't even matter which gas is in there.

## Where does it come from?

You know the three laws of a fixed amount of gas. Put together they say that $\frac{pV}{T}$ doesn't change. Now add Amedeo Avogadro's idea of 1811: at the same pressure and temperature, equal volumes of *any* gas hold the same number of molecules. So twice the moles means twice the volume.

Everything goes into a single equation:

$$
p\,V = n\,R\,T
$$

$R$ is the **gas constant**, and it's the same for every gas. What does change is its number when you change the units:

| If you use | R is |
| --- | --- |
| atm and liters | 0.082 atm·L/(mol·K) |
| pascals and cubic meters | 8.31 J/(mol·K) |

Choose one row and stay in it. Temperature is **always** in kelvins.

![A box with a few flying molecules, labeled with pressure, volume, temperature and moles. Beside it the equation, and below it the four forms, each solved for one of the letters.](/figures/idealgas.svg)

## How do you use it?

Four letters change, and you're given three of them.

**Example 1.** What's the volume of 1.00 mol of any gas at 0 °C and 1.00 atm?

$$
V = \frac{nRT}{p} = \frac{1.00 \times 0.082 \times 273}{1.00} = 22.4 \text{ L}
$$

At 25 °C it's 24.4 L. So the famous 22.4 is only true at 0 °C and 1 atm.

**Example 2.** How many molecules of air are there in a room of 40 m³ at 20 °C and 1.00 atm?

1. $V = 40{,}000$ L, $T = 293$ K.
2. $n = \frac{pV}{RT} = \frac{1.00 \times 40{,}000}{0.082 \times 293} = 1{,}660$ mol.
3. $1{,}660 \times 6.02 \times 10^{23} = 1.0 \times 10^{27}$ molecules.
4. And since a mole of air has about 29 g, it weighs $1{,}660 \times 29 = 48{,}000$ g. The air in your bedroom weighs as much as a person.

**Example 3.** A tank of 12 L holds 64 g of oxygen ($M = 32$) at 27 °C. What's the pressure?

1. $n = \frac{64}{32} = 2.0$ mol. $T = 300$ K.
2. $p = \frac{2.0 \times 0.082 \times 300}{12} = 4.1$ atm.

## How do you weigh a molecule with it?

If you know the mass $m$ of a gas, then $n = \frac{m}{M}$. Put that in and solve for the molar mass:

$$
M = \frac{m\,R\,T}{p\,V}
$$

**Example 4.** A bulb of 0.500 L holds 0.88 g of an unknown gas at 27 °C and 1.00 atm. What might it be?

$M = \frac{0.88 \times 0.082 \times 300}{1.00 \times 0.500} = 43$ g/mol. It could be carbon dioxide (44), propane (44) or nitrous oxide (44). A burning match would tell them apart: the first puts it out, the second burns and the third makes the flame brighter.

The same equation gives the **density** of a gas:

$$
\rho = \frac{m}{V} = \frac{p\,M}{R\,T}
$$

At the same pressure and temperature, the gas with the bigger $M$ is denser. Air has 29. Helium has 4 and rises. Carbon dioxide, with 44, flows over the floor like water. And hot air is less dense than cold air, because $T$ is at the bottom.

## Why "ideal"?

The equation takes molecules to be points without size that never attract each other. For air in a room the error is less than 0.1%. At hundreds of atmospheres, or close to the boiling point, real molecules do take up room and do stick a little, and then you need something better.

What if only part of it changes? If gas leaks out of a tank at constant volume and temperature, $p$ and $n$ fall together: half the pressure means half the gas. That's how the gauge on a diver's tank works as a fuel gauge.

**Example 5.** A tank of helium drops from 150 to 30 atm during a party. What fraction of the helium is gone? The pressure is a fifth of what it was, so a fifth of the moles are left. Four fifths are in the balloons, which is $80\%$, and you didn't need the volume of the tank or the temperature.

Before you calculate, make this check: **p** in atm (760 mmHg = 1 atm = 101,300 Pa), **V** in liters, **T** in kelvins. Most wrong answers come from a Celsius temperature or from milliliters.

## Your turn

**What is R?** The gas constant, the same for all gases: 0.082 atm·L/(mol·K), or 8.31 J/(mol·K).

**Does a mole of helium take up less room than a mole of carbon dioxide?** No. At the same pressure and temperature any gas has the same volume per mole.

**When is the molar volume 22.4 L?** At 0 °C and 1 atm.

**Which units go with R = 0.082?** Atmospheres, liters, moles and kelvins.

**Why does hot air rise?** At the same pressure its density, $pM/(RT)$, is smaller than that of the cold air around it.

## What to take away

$pV = nRT$ for any gas: atmospheres and liters with 0.082, pascals and cubic meters with 8.31, and always kelvins. With $n = m/M$ it also gives you the molar mass and the density.
