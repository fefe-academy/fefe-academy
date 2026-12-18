---
title: "Gas Volumes and the Concentration Units"
level: 5
subject: chemistry
unit: "B"
order: 2
status: "available"
updated: "2026-12-10"
video: null
duration: null
cover: "At 0 °C and 1 atm, one mole of any ideal gas takes up 22.414 liters. Molarity and molality are not the same number."
---
A chemist has to answer two questions all day: how much stuff, and how much space it is in. The units that answer them are easy to mix up, and the mix-ups cost real money.

**And there are four of them, and they divide cleanly into two families.** And molarity and molar volume are reciprocal, because one counts moles in a volume and the other counts volume per mole. And molality, mass fraction and parts per million all avoid the volume of the solution entirely, because the volume of a solution changes with temperature.

## Moles per liter: molarity

**And molar concentration, or molarity, is the number of moles of solute per liter of solution.** And it is written with the concentration in square brackets, and it is the unit that titrations, spectroscopy and most laboratory work use.

**And the unit is mol/L, and it is the only one of these four that carries a dimension of volume in the denominator.** And the relationship is simply

$c = \frac{n}{V}$

**And a solution of sodium carbonate with a formal concentration of 1 mol/L does not contain 1 mol/L of carbonate ions.** And it contains 2 mol/L of sodium ions, because the salt dissociates, and the formal concentration counts the formula units that were dissolved while the molar concentration counts the individual species. And that distinction is the one that catches people out.

## Liters per mole: the molar volume of a gas

**And the molar volume of a substance is the quotient of the volume it occupies by the amount of it, and it is also equal to the molar mass divided by the density.** And for an ideal gas it comes straight out of the gas equation:

$V_m = \frac{RT}{P}$

**And standard temperature and pressure has been defined twice, and the difference is small but real.** And until 1982 it meant 273.15 K and exactly 1 standard atmosphere, 101,325 Pa, and since 1982 it has meant 273.15 K and exactly 1 bar, 100,000 Pa. And that gives

$V_m = \frac{8.3145 \times 273.15}{101.325} = 22.414\ \text{dm}^3/\text{mol} \quad \text{at } 0\,^\circ\text{C and } 101.325\ \text{kPa}$

$V_m = \frac{8.3145 \times 273.15}{100.000} = 22.711\ \text{dm}^3/\text{mol} \quad \text{at } 0\,^\circ\text{C and } 100\ \text{kPa}$

**And the difference between those two numbers is 1.3%, and it matters whenever a contract is written in standard cubic meters.** And a related standard, standard ambient temperature and pressure, is 298.15 K and 1 atm, and it is the one used for gas volume corrections in laboratory work.

**And here is the calculation.** And 5.00 mol of a gas at 0 °C and 101.325 kPa occupies

$V = n \times V_m = 5.00\ \text{mol} \times 22.414\ \text{dm}^3/\text{mol} = 112.1\ \text{dm}^3$

**And the same gas at 25 °C and the same pressure needs the gas equation rather than the standard table.** And with $R = 8.3145$ J/(mol K),

$V = \frac{nRT}{P} = \frac{5.00 \times 8.3145 \times 298.15}{101325} = 0.1223\ \text{m}^3 = 122.3\ \text{dm}^3$

**And the ratio of those two volumes is 122.3/112.1 = 1.091, and that is exactly 298.15/273.15, which is the only thing that changed.**

## Moles per kilogram: molality

**And molality is a measure of the amount of solute relative to a given mass of solvent, and it contrasts with molarity, which is based on a given volume of solution.** And the unit is mol/kg, and

$b = \frac{n_{\text{solute}}}{m_{\text{solvent}}}$

**And the reason to reach for molality is that it does not change with temperature.** And the volume of most solutions changes slightly with temperature through thermal expansion, and a concentration expressed per unit volume therefore drifts, and a concentration expressed per unit mass of solvent does not.

**And here is a chain of conversions with one number.** And 10.0 g of sodium chloride is dissolved in 90.0 g of water, and the molar mass of sodium chloride is 58.443 g/mol, so

$n(NaCl) = \frac{10.0\ \text{g}}{58.443\ \text{g/mol}} = 0.1711\ \text{mol}$

$b = \frac{0.1711\ \text{mol}}{0.0900\ \text{kg}} = 1.90\ \text{mol/kg}$

**And the mass fraction of the same solution is**

$w = \frac{10.0\ \text{g}}{100.0\ \text{g}} = 0.100 = 10.0\%$

**And 10.0% is 100,000 parts per million, because a part per million is one part in a million.** And in dilute aqueous work it is common to assume the density of water is 1.00 g/mL, so 1 kg of water is 1 L of water, and 1 ppm corresponds to 1 mg/L while 1 ppb corresponds to 1 µg/L. And that last assumption is the one that makes parts per million so convenient in water analysis and so dangerous anywhere else.

## The volume of a mole that is not a gas

And the molar volume has a second form, and it works for liquids and
solids as well:

$$
V_m = \frac{M}{\rho}
$$

And $M$ is the molar mass and $\rho$ the density, so the volume a mole
occupies is the mass of that mole divided by how tightly the mass is
packed.

And one mole of liquid water has a mass of 18.015 g and a density of
0.9982 g/cm³.

*Step one, find the question:* the volume of one mole of liquid water, in
cubic centimeters.

*Step two, the givens:* the molar mass is 18.015 g/mol and the density is
0.9982 g/cm³.

*Step three, the equation:* $V_m = M/\rho$.

*Step four, the arithmetic:* $V_m = 18.015/0.9982 = 18.05$ cm³/mol.

*Step five, the check:* the same mole as a gas at standard conditions
takes 22,414 cm³, which is 1,242 times as much room, and a liquid whose
molecules touch should take far less space than a gas whose molecules fly
apart.

## What the number cannot tell you

And 22.414 dm³/mol is the ideal gas value, and an ideal gas is a
fiction. And real molecules have size and attract one another, so a real
gas at the same temperature and pressure takes up a slightly different
volume. And a molar volume written without its conditions attached is not
a quantity at all.

## Your turn

**What is the molarity of a solution made by dissolving 5.85 g of sodium chloride in enough water to make 100.0 mL of solution?** $5.85/58.443 = 0.1001$ mol, so $c = 0.1001/0.1000 = 1.001$ mol/L.

**Why is 22.414 dm³/mol not the molar volume of every gas at every temperature?** Because it is the value at one temperature and pressure. At 25 °C and 1 atm the molar volume is about 24.47 dm³/mol, and it scales with T at constant pressure.

**A solution has a molality of 2.0 mol/kg and a molarity of 1.8 mol/L. What does that say about the solution?** It is denser than 1 kg/L, so adding solute to water here increases the mass faster than the volume, which happens when the solvent is not water.

**Convert 250 ppm of nitrate in drinking water into a mass fraction.** $250 \times 10^{-6} = 2.50 \times 10^{-4}$, which is 0.0250%.

**Why does a parts per million figure in a gas mean something different from the same figure in a liquid?** In a gas the denominator is volume, so the number is a mole fraction and depends on molar mass, while in a liquid it is usually a mass fraction.

## What to take away

Molarity counts moles per liter of solution and molality counts moles per kilogram of solvent, and the two differ because solution volume changes with temperature. The molar volume of an ideal gas at standard conditions is 22.414 dm³/mol at 1 atm and 22.711 dm³/mol at 1 bar, and it moves with temperature by exactly the ratio of the temperatures. And mass fraction and parts per million are dimensionless, which makes them portable between laboratories but also easy to misread when the denominator changes from mass to volume.
