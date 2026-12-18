---
title: "Enthalpy of Reaction and Hess's Law"
level: 2
subject: chemistry
unit: "E"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The heat of a reaction can be calculated from tables, even when nobody has ever run that reaction."
---
How can you work out the heat of a reaction you cannot put in a bomb calorimeter? You cannot put every reaction in a bomb calorimeter: there are millions of them, some of them would take a furnace at 3000 °C to happen at all, and some of them happen so slowly that a calorimeter would outlive the experimenter. Yet you can calculate their heats.

Yet you can calculate their heats.

## What is an enthalpy change?

**The first thing to get straight is that enthalpy is a state
function, and that single fact is what makes the whole subject work.**

**Enthalpy is defined as heat content: H = U + pV**, where U is the
internal energy and pV the pressure-volume term.

**At constant pressure the heat of the reaction is exactly the
enthalpy change of the reacting system.** The volume changes during the
reaction, so the system does work on its surroundings by expanding, and
enthalpy is the accounting for that work.

**At constant volume there is no work of that kind**, because the
container is rigid, so the heat of reaction at constant volume equals the
change in the internal energy, ΔU. The two are not the same number,
which is why calorimeters are careful about being sealed and rigid.

**The standard enthalpy of reaction is the working quantity.** It is
related to the standard enthalpies of formation by:


$$
\Delta H_{\text{rxn}}^\ominus = \sum \nu_i \Delta H_{f,i}^\ominus(\text{products}) - \sum \nu_i \Delta H_{f,i}^\ominus(\text{reactants})
$$


**The formation enthalpy is the cleanest quantity in thermochemistry.**
It is the enthalpy change during the formation of 1 mole of the substance
from its constituent elements in their standard states.

**The standard state is a pressure, not a place.** The standard
pressure value is 10⁵ Pa, which is 1 bar, and tabulated formation
enthalpies are given at 298 K.

**The elements get a gift.** By convention, the enthalpy of each
element in its standard state is assigned a value of zero, and that is
why the sums above have no entries for O₂ or for graphite.

## How do you calculate the enthalpy of burning methane?

**Here is the calculation, using only tabulated numbers.** The
reaction is the combustion of methane:


$$
\text{CH}_4(\text{g}) + 2\text{O}_2(\text{g}) \rightarrow \text{CO}_2(\text{g}) + 2\text{H}_2\text{O}(\text{l})
$$


**The tabulated standard enthalpies of formation, in kJ/mol:**
CH₄(g) −74.9, O₂(g) 0, CO₂(g) −393.509, H₂O(l) −285.8.

**The sums run over products minus reactants, with the coefficients
multiplied in:**


$$
\Delta H^\ominus = \left[(-393.509) + 2(-285.8)\right] - \left[(-74.9) + 2(0)\right]
$$



$$
= [-393.509 - 571.6] - [-74.9] = -965.109 + 74.9 = -890.2\ \text{kJ/mol}
$$


**That is the answer, and it is negative because methane burns.**
Every bond broken costs energy and every bond made returns some, and
here the making wins by 890 kJ/mol.

**The same reaction with steam instead of liquid water gives a
different number.** H₂O(g) has a formation enthalpy of −241.818 kJ/mol,
so:


$$
\Delta H^\ominus = \left[(-393.509) + 2(-241.818)\right] - (-74.9) = -802.2\ \text{kJ/mol}
$$


**The gap between the two answers is 88 kJ/mol, and that gap is the
enthalpy of vaporizing the two moles of water.** A small, satisfying
check that the arithmetic is behaving.

## What is Hess's law?

**The reason the calculation above works is a law with a name.**
Hess's law of constant heat summation states that the total enthalpy
change of a reaction is independent of the sequence of steps.

**Germain Hess, a Swiss-born Russian chemist and physician,
published it in 1840.** The law is now understood as an expression of
the fact that the enthalpy of a process is independent of the path taken,
that is, enthalpy is a state function.

**If it were not true, you could violate the first law of
thermodynamics.** That is the whole argument.

**Enthalpy is an extensive property, meaning that its value is
proportional to the system size.** The enthalpy change is proportional to
the number of moles, so double the equation and you double the ΔH.

**The two rules for combining equations follow directly, and they are
the only two you need.**

- **When a reaction is reversed, the magnitude of ΔH stays the same but
  the sign changes.**
- **When the balanced equation for a reaction is multiplied by an
  integer, the corresponding value of ΔH is multiplied by that integer
  as well.**

**A worked example with three equations and one unknown.** Suppose:

| Equation | ΔH |
|---|---|
| C(graphite) + O₂ → CO₂(g) | −393.5 kJ/mol |
| C(graphite) + ½O₂ → CO(g) | −110.5 kJ/mol |
| CO(g) + ½O₂ → CO₂(g) | −283.0 kJ/mol |

**Then the first reaction is the sum of the second and the third, so
−110.5 + (−283.0) = −393.5 kJ/mol.**

**That identity is Hess's law in its most usable form.** You build
the reaction you want out of reactions you have measured, add the ΔH values
as you go, and the answer falls out of the bookkeeping.

**The harder version, with boron oxide.** Suppose:

| Equation | ΔH |
|---|---|
| B₂O₃(s) + 3H₂O(g) → 3O₂(g) + B₂H₆(g) | 2035 kJ/mol |
| H₂O(l) → H₂O(g) | 44 kJ/mol |
| H₂(g) + ½O₂(g) → H₂O(l) | −286 kJ/mol |
| 2B(s) + 3H₂(g) → B₂H₆(g) | 36 kJ/mol |

**You want the enthalpy of formation of 2B(s) + 3/2O₂(g) →
B₂O₃(s).** Reverse the first equation, reverse the second and multiply
it by 3, reverse the third and multiply it by 3, and add the fourth
unchanged. The H₂, H₂O and B₂H₆ all cancel, and what is left is the
target equation, with an enthalpy change of:


$$
-2035 + (-132) + 858 + 36 = -1273\ \text{kJ/mol}
$$


## What is Hess's law useful for?

**Hess's law allows the enthalpy change for a reaction to be
calculated even when it cannot be measured directly.** It is
specifically useful for the enthalpies of formation of unstable
intermediates like CO(g) and NO(g), for heat changes in phase and
allotropic transitions, for lattice energies of ionic substances by
constructing Born-Haber cycles if the electron affinity is known, and for
electron affinities using a Born-Haber cycle with a theoretical lattice
energy.

**The same ideas reach beyond enthalpy.** Hess's law can be expanded
to include entropy and Gibbs free energy, since these are also state
functions, and combining ΔG° values can help determine entropy values
that have not been measured directly.

**The temperature dependence has a law of its own.** Kirchhoff's law
states that the temperature derivative of ΔH for a reaction is the
difference in heat capacity between products and reactants, which permits
the heat of reaction at one temperature to be evaluated from measurements
at another.

## Your turn

**Why is ΔH for the combustion of methane more negative when the
water formed is liquid rather than steam?** Because condensing steam
releases the enthalpy of vaporization, about 44 kJ/mol per mole of
water, and two moles of water condense.

**You reverse the equation C(graphite) + O₂ → CO₂. What happens to
ΔH?** The sign flips: −393.5 becomes +393.5 kJ/mol.

**You double a balanced equation. What happens to the enthalpy
change?** It doubles, because enthalpy is an extensive property, being
proportional to the amount of substance.

**The standard enthalpy of formation of O₂(g) is zero. Why?** By
convention, the enthalpy of each element in its standard state is
assigned zero, and O₂(g) is oxygen in its standard state.

**How do you get the enthalpy of formation of a substance that does
not form from its elements directly, such as CH₄?** Burn it and use
Hess's law: the combustion equation plus the formation enthalpies of CO₂
and H₂O let you solve for it.

## What to take away

Enthalpy is a state function, and the enthalpy change of a reaction depends
only on where you start and where you end, never on the route. **That is
why you can add enthalpies, reverse them, multiply them, and assemble a
reaction you have never run, and the numbers stay honest.** With the
tabulated enthalpies of formation you can get the heat of any reaction to
a few kJ/mol without touching a calorimeter.
