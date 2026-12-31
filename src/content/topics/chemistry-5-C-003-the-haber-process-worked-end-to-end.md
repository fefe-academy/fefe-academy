---
title: "The Haber Process, Worked End to End"
level: 5
subject: chemistry
unit: "F"
order: 6
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Fifteen percent of the nitrogen converts on each pass, and 97% converts overall. The gap between those two numbers is the whole plant."
---
How does the Haber process work? The reaction that keeps most of the
world's farmland supplied with nitrogen never runs to completion. Almost
everything in it is a deliberate compromise, and the numbers say exactly
where the compromises sit.

## What is the reaction and the bind it creates?

**The synthesis of ammonia is the reaction between nitrogen and hydrogen:**

$$
\mathrm{N_2} + 3\mathrm{H_2} \rightleftharpoons 2\mathrm{NH_3} \qquad \Delta H^{\circ} = -92.28\ \text{kJ per mol } \mathrm{N_2}
$$

**Because it is exothermic, a low temperature favors ammonia.** The equilibrium constant reaches unity at around 150 to 200 °C, so below that temperature the equilibrium is genuinely favorable and above it the equilibrium turns against the product.

**A low temperature is exactly what you cannot use, because the reaction is slow.** The slowness has a specific cause: the two nitrogen atoms are held together by a triple bond, and breaking it is the rate-determining step. The iron catalyst works by adsorbing both gases onto its surface, where the energy released on adsorption is enough to break that bond. The catalyst is alpha iron made by reducing magnetite, promoted with potassium oxide, calcium oxide, silicon dioxide and aluminum oxide.

**The bind is this: the temperature that gives a good equilibrium gives
a hopeless rate, and the pressure that gives a good rate costs a fortune
in steel.** Plants run at pressures between about 150 and 350 bar and
temperatures between about 400 and 500 °C, with nitrogen and hydrogen
fed in the ratio of 1 to 3. About 200 bar and 450 °C is typical.

**Fritz Haber and his assistant Robert Le Rossignol demonstrated the
process in the summer of 1909, making ammonia drop by drop at about 125
mL per hour.** Carl Bosch scaled it up for BASF, and the first
industrial plant opened at Oppau in 1913 and reached 20 metric tons per
day in 1914. Haber won the Nobel Prize in Chemistry in 1918, and Bosch
won it in 1931.

## What does one pass through the reactor actually do?

**The honest number is that only about 15% of the nitrogen in the feed is converted on each pass through the catalyst, and everything else about the plant follows from that.**

**Take a basis of 100 mol of fresh feed, made of 25 mol of nitrogen and 75 mol of hydrogen.** With 15% of the nitrogen converted, the reactor consumes 3.75 mol of nitrogen and 11.25 mol of hydrogen, and makes 7.50 mol of ammonia:

$$
n(\mathrm{NH_3}) = 7.50\ \text{mol} \quad n(\mathrm{N_2}) = 21.25\ \text{mol} \quad n(\mathrm{H_2}) = 63.75\ \text{mol}
$$

**The gas leaving the reactor is 92.50 mol in total, and the ammonia is 7.50 mol of that, which is 8.1% by volume.** The ammonia is then condensed out at around −20 °C, leaving 85.00 mol of nitrogen and hydrogen to be pumped back to the reactor.

**That recycle is the point of the whole design.** With the unreacted
gases going around again and again, the overall conversion reaches about
97%, even though a single pass converts only about 15%. Modern reactors
with several beds of catalyst do better on each pass, and the gas
leaving them can be close to 20% ammonia, but the recycle is still what
makes the process pay.

## What does the equilibrium constant say about pressure?

**The equilibrium constant for the reaction is written in terms of partial pressures:**

$$
K_p = \frac{p(\mathrm{NH_3})^2}{p(\mathrm{N_2})\,p(\mathrm{H_2})^3}
$$

**You can estimate it from the plant.** Suppose the gas has reached
equilibrium with 20 mol of ammonia, 20 mol of nitrogen and 60 mol of
hydrogen in every 100 mol. At 200 bar the partial pressures are 40 bar,
40 bar and 120 bar. Then:

$$
K_p = \frac{40^2}{40 \times 120^3} = \frac{1600}{69{,}120{,}000} = 2.31 \times 10^{-5}
$$

**The reason the pressure is worth paying for is now easy to see.**
$Q_p$ has two powers of pressure in the numerator and four in the
denominator, so it scales as the inverse square of the total pressure.
Cut the pressure from 200 bar to 100 bar with the composition unchanged,
and the partial pressures become 20 bar, 20 bar and 60 bar, and

$$
Q_p = \frac{20^2}{20 \times 60^3} = 9.26 \times 10^{-5} = 4K_p
$$

**A reaction quotient four times the equilibrium constant means the
mixture is not at equilibrium and the reaction runs backwards,
converting ammonia back into nitrogen and hydrogen.** Without the 200
bar the plant could never reach that much ammonia.

## How much feed does a year's ammonia take?

**In 2024 the world made about 190 million metric tons of ammonia,
almost all of it this way.** That took about 2% of the energy the world
uses and caused between 1 and 2% of its carbon dioxide emissions. The
mass balance behind that number shows where the hydrogen comes from.

**Ammonia has a molar mass of 17.031 g/mol, so the total amount made in a year is:**

$$
n(\mathrm{NH_3}) = \frac{1.90 \times 10^{14}\ \text{g}}{17.031\ \text{g/mol}} = 1.116 \times 10^{13}\ \text{mol}
$$

**Each mole of ammonia needs 1.5 mol of hydrogen and 0.5 mol of nitrogen:**

$$
m(\mathrm{H_2}) = 1.5 \times 1.116 \times 10^{13} \times 2.016\ \text{g/mol} = 3.37 \times 10^{13}\ \text{g} = 33.7\ \text{million metric tons}
$$

$$
m(\mathrm{N_2}) = 0.5 \times 1.116 \times 10^{13} \times 28.014\ \text{g/mol} = 1.56 \times 10^{14}\ \text{g} = 156\ \text{million metric tons}
$$

**Most of that hydrogen comes from natural gas, by steam reforming and
shift conversion, which together turn one mole of methane into four
moles of hydrogen:**

$$
\mathrm{CH_4} + 2\mathrm{H_2O} \rightarrow \mathrm{CO_2} + 4\mathrm{H_2}
$$

**If all of the hydrogen were made that way, the methane needed would
be:**

$$
n(\mathrm{CH_4}) = \frac{1.674 \times 10^{13}}{4} = 4.18 \times 10^{12}\ \text{mol} \qquad m(\mathrm{CH_4}) = 4.18 \times 10^{12} \times 16.043\ \text{g/mol} = 6.71 \times 10^{13}\ \text{g}
$$

**That is 67 million metric tons of methane a year, before counting the
gas burned to heat the process.** With that fuel included, ammonia takes
roughly 4% of the world's natural gas. Much of the carbon dioxide from
the shift converter is captured and turned into urea, a fertilizer, and
it escapes into the air later, when the urea breaks down in the soil.

## Your turn

**Why does raising the pressure increase the yield of ammonia?** Because four moles of gas become two, and the equilibrium constant does not change. Compressing the mixture raises every partial pressure, and the reaction quotient falls below $K$, so the reaction runs forward.

**A single pass converts 15% of the nitrogen in a fresh feed of 25 mol of nitrogen. How much ammonia is made?** $0.15 \times 25 = 3.75$ mol of nitrogen is consumed, and each mole gives two moles of ammonia, so 7.50 mol of ammonia.

**An equilibrium mixture of nitrogen, hydrogen and ammonia at 200 bar
has $K_p = 2.31 \times 10^{-5}$. What happens to the reaction quotient
if the pressure is halved and the composition is unchanged?** It becomes
four times as large, $9.26 \times 10^{-5}$, because $Q_p$ scales as
$1/P^2$. The constant itself does not change, so the reaction runs
backward.

**A year's ammonia takes $1.67 \times 10^{13}$ mol of hydrogen. How much
methane would supply it if each mole of methane gave only three moles of
hydrogen?** $1.67 \times 10^{13}/3 = 5.57 \times 10^{12}$ mol, or about
89 million metric tons.

**What would happen to the plant if the catalyst were removed?** Almost
nothing would react, even at 500 °C, because the nitrogen triple bond is
too strong for gas-phase collisions to break. The equilibrium position
would be unchanged, but the reaction would stop.

## What to take away

Every number in a working plant is a compromise, and the ammonia synthesis is the clearest case: the temperature is too high for the equilibrium and too low for the rate, the pressure is set by what steel can survive, and 15% conversion per pass is rescued by recycling. Once you can compute the equilibrium constant from the composition of the loop gas, and the feed from the tonnage of product, the process stops being a diagram and becomes arithmetic.
