---
title: "From the Laboratory to the Plant"
level: 5
subject: chemistry
unit: "H"
order: 3
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "A reaction that works in a flask has to survive a plant, and the plant decides whether it is worth building."
---
A reaction that works in a flask can be a disaster in a plant, and the distance between the two is measured in tonnes per year. Chemical engineering is the discipline of closing that distance: designing a reaction into a set of vessels, pipes, temperatures, and pressures that will still be running in twenty years.

## What an engineer actually designs

**And a chemical engineer uses chemistry, physics, mathematics, biology, and economics to efficiently use, produce, design, transport and transform energy and materials.** And the work ranges from nanotechnology in the laboratory to large-scale industrial processes that convert raw materials into useful forms, and it includes safety assessments, process design, modeling, control engineering, and operating instructions.

**And the design is broken into two kinds of operation.** And unit operations, such as crystallization, filtration, drying and evaporation, prepare reactants, purify and separate products, recycle unspent reactants, and control energy transfer in reactors.

**And the physics that has to be modeled is transport.** And modeling and analysis of transport phenomena is essential for many industrial applications, and transport phenomena involve fluid dynamics, heat transfer and mass transfer, which are governed mainly by momentum transfer, energy transfer and transport of chemical species.

**And the drawing that carries the whole design is the process flow diagram.** And process design requires the definition of equipment types and sizes as well as how they are connected and the materials of construction, and the details are often printed on a process flow diagram, used to control the capacity and reliability of a new or existing factory.

## The classic case: sulfuric acid

**And the contact process is the textbook demonstration of how a reaction is built into a plant.** And it has four stages: sulfur and oxygen are combined to form sulfur dioxide, which is purified; excess oxygen is added to the sulfur dioxide in the presence of vanadium pentoxide at 450 °C and 1 to 2 atm; the sulfur trioxide is added to sulfuric acid to give oleum; and the oleum is added to water to form sulfuric acid.

**And the second stage is a compromise between equilibrium and rate.** And the reaction is

$$
\mathrm{2\,SO_2(g) + O_2(g) \rightleftharpoons 2\,SO_3(g)}
$$

**And it is exothermic, with an enthalpy change of -197 kJ per mole of reaction.** And by Le Chatelier's principle lower temperatures favor the formation of sulfur trioxide, but if the temperature is too low the reaction rate becomes uneconomical, and in industrial practice the oxidation is carried out at about 420 to 620 °C over vanadium(V) oxide catalysts, typically around 450 °C, at near-atmospheric pressure. And below that range the catalyst is deactivated by vanadium(IV) compounds.

**And the heat is handled by design, not by accident.** And to conserve energy the mixture is heated by exhaust gases through heat exchangers, and the sulfur trioxide is dissolved in concentrated sulfuric acid in the absorption tower to form oleum rather than added directly to water, because that reaction is so exothermic that acidic vapors and mists form instead of a liquid.

## Yield and scale

**And the economics of a plant are set by the yield and the scale.** And a reaction that gives 95% yield in a flask gives a different number in a plant, because the plant runs on a continuous feed and product stream, and the unreacted material is recycled rather than thrown away.

**And specialty chemicals are the opposite case.** And specialty and fine chemical manufacturing are mostly made in discrete batch processes, and those manufacturers are often found in multi-sector business parks.

## Safety

**And the history of industrial accidents is a history of scale.** And the 1974 Flixborough disaster in the United Kingdom resulted in 28 deaths, as well as damage to a chemical plant and three nearby villages, and the 1984 Bhopal disaster in India resulted in at least 4,000 deaths.

**And those incidents changed the profession.** And they affected the reputation of the trade as industrial safety and environmental protection were given more focus, and in response the IChemE required safety to be part of every degree course it accredited after 1982, and by the 1970s legislation and monitoring agencies had been instituted in various countries, and the systematic application of safety principles to process plants became a discipline, known as process safety.

**And the environmental argument grew alongside the safety argument.** And Silent Spring, published in 1962, alerted its readers to the harmful effects of DDT, and green chemistry emerged from the same period, with the design of products and processes that reduce or eliminate the use and generation of hazardous substances.

## Worked calculation: the heat from an exothermic reaction

**And the heat duty of a reactor is what decides how much cooling it needs.** And take the oxidation stage of the contact process, and suppose a plant oxidizes 100000 mol of sulfur dioxide per hour, and the enthalpy change is -197 kJ per mole of reaction as written, which consumes 2 mol of sulfur dioxide.

**And so the heat released per hour is**

$$
Q = 100000\ \mathrm{mol} \times \frac{197\ \mathrm{kJ}}{2\ \mathrm{mol}} = 9.85 \times 10^6\ \mathrm{kJ\,h^{-1}}
$$

**And that is a rate of about 2.74 megawatts of heat to remove.** And the calculation in watts is

$$
P = \frac{9.85 \times 10^6\ \mathrm{kJ\,h^{-1}}}{3600\ \mathrm{s\,h^{-1}}} \times 10^3\ \mathrm{W\,kJ^{-1}} = 2.74 \times 10^6\ \mathrm{W}
$$

**And that number sets the size of the heat exchanger.** And if the coolant enters and leaves at a temperature difference of 30 K, then the mass flow rate of the coolant follows from the heat capacity of water, which is about 4.18 kJ per kilogram per kelvin, so

$$
\dot{m} = \frac{9.85 \times 10^6}{4.18 \times 30} = 7.85 \times 10^4\ \mathrm{kg\,h^{-1}}
$$

**And so the exchanger moves about 79 tonnes of cooling water an hour for every 100 kmol of sulfur dioxide converted.**

## Your turn

**Why does the contact process not run at a lower temperature?** Because the reaction is exothermic and reversible, so a lower temperature gives a higher equilibrium conversion, but the rate becomes uneconomical.

**Why is sulfur trioxide dissolved in concentrated sulfuric acid rather than in water?** Because the reaction with water is so exothermic that acidic vapors and mists form instead of a liquid, so the heat is taken up in a controlled way by the less exothermic step into oleum.

**A plant must remove 5.0 MW of heat from a reactor.** How much cooling water per hour does that need at a 30 K temperature difference? $\dot{m} = 5.0 \times 10^6 \times 3600/(4.18 \times 30) = 1.43 \times 10^8\ \mathrm{kg\,h^{-1}}$, which is about 143000 tonnes an hour.

**Why are specialty chemicals made in batch plants rather than continuous ones?** Because the volumes are small and there are many formulations, and a batch plant can change from one product to the next, whereas a continuous plant is optimized for one product at high volume.

**What is the first principle of green chemistry, and why is it first?** Prevention, because preventing waste is better than treating or cleaning up waste after it has been created, and the waste is cheaper never made.

## What to take away

A chemical plant is a piece of thermodynamics and heat transfer with a reaction inside it, and every number in the design comes from balancing what the chemistry wants against what the equipment can do. The equilibrium yield sets the ceiling, the plant scale sets the cost, and the safety case sets whether it is allowed to run at all.
