---
title: "The Haber Process, Worked End to End"
level: 5
subject: chemistry
unit: "C"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Fifteen percent of the nitrogen converts on each pass, and 97% converts overall. The gap between those two numbers is the whole plant."
---
No industrial reaction runs to completion, and the one that feeds the world with nitrogen is the clearest example. Almost everything in it is a deliberate compromise, and the numbers say exactly where the compromises sit.

## The reaction and the bind it puts you in

**And the synthesis of ammonia is the reaction between nitrogen and hydrogen:**

$$
N_2 + 3H_2 \rightleftharpoons 2NH_3 \qquad \Delta H^{\circ} = -92.28\ \text{kJ per mol } N_2
$$

**And because it is exothermic, a low temperature favors ammonia.** And the equilibrium constant reaches unity at around 150 to 200 °C, so below that temperature the equilibrium is genuinely favorable and above it the equilibrium turns against the product.

**And a low temperature is exactly what you cannot use, because the reaction is slow.** And the slowness has a specific cause: the two nitrogen atoms are held together by a triple bond, and breaking it is the rate-determining step. And the iron catalyst works by adsorbing both gases onto its surface, where the energy released on adsorption is enough to break that bond. And the catalyst is alpha iron made by reducing magnetite, promoted with potassium oxide, calcium oxide, silicon dioxide and aluminum oxide.

**And so the bind is this: the temperature that gives a good equilibrium gives a hopeless rate, and the pressure that gives a good rate costs a fortune in steel.** And the numbers the industry settled on are a pressure of 250 to 350 bar, a temperature of 450 to 550 °C, and a feed of nitrogen and hydrogen in the ratio of 1 to 3. And most modern plants run at about 200 bar and 500 °C.

**And Fritz Haber and his assistant Robert Le Rossignol demonstrated the process in the summer of 1909, making ammonia drop by drop at about 125 mL per hour.** And Carl Bosch scaled it up for BASF, and the first industrial plant opened at Oppau in 1913 and reached 20 tonnes per day in 1914. And Haber won the Nobel Prize in Chemistry in 1918, and Bosch won it in 1931.

## What one pass through the reactor actually does

**And the honest number is that only about 15% of the nitrogen in the feed is converted on each pass through the catalyst, and everything else about the plant follows from that.**

**And take a basis of 100 mol of fresh feed, made of 25 mol of nitrogen and 75 mol of hydrogen.** And with 15% of the nitrogen converted, the reactor consumes 3.75 mol of nitrogen and 11.25 mol of hydrogen, and makes 7.50 mol of ammonia:

$$
n(NH_3) = 7.50\ \text{mol} \quad n(N_2) = 21.25\ \text{mol} \quad n(H_2) = 63.75\ \text{mol}
$$

**And the gas leaving the reactor is 92.50 mol in total, and the ammonia is 7.50 mol of that, which is 8.1% by volume.** And the ammonia is then condensed out at around −20 °C, leaving 85.00 mol of nitrogen and hydrogen to be pumped back to the reactor.

**And that recycle is the point of the whole design.** And with the unreacted gases going round again and again, the overall conversion reaches about 97%, even though no single pass gets past 15%. And the loop gas carries about 20% ammonia by volume, and that figure, not the 8.1% of a fresh pass, is what the reactor is designed around.

## The equilibrium constant, and what pressure really buys

**And the equilibrium constant for the reaction is written in terms of partial pressures:**

$$
K_p = \frac{p(NH_3)^2}{p(N_2)\,p(H_2)^3}
$$

**And you can read it straight off the plant.** And take the loop gas as 20 mol of ammonia, 20 mol of nitrogen and 60 mol of hydrogen in every 100 mol, so at 200 bar the partial pressures are 40 bar, 40 bar and 120 bar. And then:

$$
K_p = \frac{40^2}{40 \times 120^3} = \frac{1600}{69{,}120{,}000} = 2.31 \times 10^{-5}
$$

**And the reason the pressure is worth paying for is now easy to see.** And $Q_p$ has two powers of total pressure in the denominator and two in the numerator, so it scales as the inverse square of the pressure. And cut the pressure from 200 bar to 100 bar with the composition unchanged, and the partial pressures become 20 bar, 20 bar and 60 bar, and

$$
Q_p = \frac{20^2}{20 \times 60^3} = 9.26 \times 10^{-5} = 4K_p
$$

**And a reaction quotient four times the equilibrium constant means the mixture is not at equilibrium and the reaction runs backwards, converting ammonia back into nitrogen and hydrogen.** And so the 200 bar is not a detail of the engineering; it is what makes the ammonia worth making at all.

## The feed for 230 million tonnes

**And in 2018 the process produced about 230 million tonnes of ammonia, using 1 to 2% of the world's energy and causing about 3% of global carbon dioxide emissions.** And the mass balance behind that number shows where the hydrogen comes from.

**And ammonia has a molar mass of 17.031 g/mol, so the total amount made in a year is:**

$$
n(NH_3) = \frac{2.30 \times 10^{14}\ \text{g}}{17.031\ \text{g/mol}} = 1.35 \times 10^{13}\ \text{mol}
$$

**And each mole of ammonia needs 1.5 mol of hydrogen and 0.5 mol of nitrogen:**

$$
m(H_2) = 1.5 \times 1.35 \times 10^{13} \times 2.016\ \text{g/mol} = 4.08 \times 10^{13}\ \text{g} = 40.8\ \text{million tonnes}
$$

$$
m(N_2) = 0.5 \times 1.35 \times 10^{13} \times 28.014\ \text{g/mol} = 1.89 \times 10^{14}\ \text{g} = 189\ \text{million tonnes}
$$

**And almost all of that hydrogen comes from natural gas, by steam reforming and shift conversion, which together turn one mole of methane into four moles of hydrogen:**

$$
CH_4 + 2H_2O \rightarrow CO_2 + 4H_2
$$

**And so the methane needed is:**

$$
n(CH_4) = \frac{2.03 \times 10^{13}}{4} = 5.07 \times 10^{12}\ \text{mol} \qquad m(CH_4) = 5.07 \times 10^{12} \times 16.043\ \text{g/mol} = 8.13 \times 10^{13}\ \text{g}
$$

**And that is 81 million tonnes of methane a year, which is why the process is said to consume 3 to 5% of the world's natural gas production.** And the carbon dioxide from the shift converter goes straight into the atmosphere, and 3% of the global total is a hard number to explain away.

## Your turn

**Why does raising the pressure increase the yield of ammonia?** Because four moles of gas become two, and the equilibrium constant does not change. Compressing the mixture raises every partial pressure, and the reaction quotient falls below $K$, so the reaction runs forward.

**A single pass converts 15% of the nitrogen in a fresh feed of 25 mol of nitrogen. How much ammonia is made?** $0.15 \times 25 = 3.75$ mol of nitrogen is consumed, and each mole gives two moles of ammonia, so 7.50 mol of ammonia.

**What is the equilibrium constant at 100 bar if the composition is unchanged and the pressure is halved?** Since $Q_p$ scales as $1/P^2$, it becomes four times as large, so $9.26 \times 10^{-5}$ instead of $2.31 \times 10^{-5}$.

**How much methane would be needed if the hydrogen came from the primary reformer alone, giving three moles of hydrogen per mole of methane?** $2.03 \times 10^{13}/3 = 6.76 \times 10^{12}$ mol, or 108 million tonnes.

**What would happen to the plant if the catalyst were removed?** Nothing would happen at all at 500 °C, because the nitrogen triple bond is too strong for gas-phase collisions to break. The equilibrium position would be unchanged, but the reaction would stop.

## What to take away

Every number in a working plant is a compromise, and the ammonia synthesis is the clearest case: the temperature is too high for the equilibrium and too low for the rate, the pressure is set by what steel can survive, and 15% conversion per pass is rescued by recycling. Once you can compute the equilibrium constant from the composition of the loop gas, and the feed from the tonnage of product, the process stops being a diagram and becomes arithmetic.
