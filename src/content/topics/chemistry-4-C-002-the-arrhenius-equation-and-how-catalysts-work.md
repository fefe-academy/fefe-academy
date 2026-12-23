---
title: "The Arrhenius Equation and How Catalysts Work"
level: 4
subject: chemistry
unit: "C"
order: 2
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Almost every rate constant depends on temperature in the same way, and that dependence is a straight line you can draw."
---
How does a rate constant change with temperature? It rises steeply. A
reaction that runs quickly in a warm flask can be glacially slow in a
cold one.

The dependence has a name, a formula, and a straight-line graph.

## What is the Arrhenius equation?

**In physical chemistry, the Arrhenius equation is a formula for the
temperature dependence of reaction rates.** In 1889 Svante Arrhenius
proposed the equation on the basis of the work of Dutch chemist Jacobus
Henricus van 't Hoff.

**The equation describes the exponential dependence of the rate constant
of a chemical reaction on the absolute temperature:**

$$
k = A e^{-E_a/RT} = A\exp\left(-\frac{E_a}{RT}\right)
$$

**Every piece of it means something.**

- **$k$ is the rate constant, the number that ties the rate of the
  reaction to the concentrations.**
- **$T$ is the absolute temperature, in kelvin.**
- **$A$ is the pre-exponential factor, also called the Arrhenius factor or
  frequency factor.**
- **$E_a$ is the molar activation energy for the reaction.**
- **$R$ is the universal gas constant, 8.314 J mol⁻¹ K⁻¹.**

**The $A$ factor is worth understanding, because it is the collision
count.** In simple collision theory $A$ counts the collisions that
happen with the proper orientation to react, and $\exp(-E_a/RT)$ is the
fraction of them that also have enough energy.

**The temperature dependence arises because a greater fraction of
molecular collisions have sufficient energy to exceed the activation
barrier as temperature increases.**

**The practical consequence is the rule every chemist quotes.** With
this equation it can be roughly estimated that the rate of reaction
increases by a factor of about 2 to 3 for every 10 °C rise in temperature,
for common values of activation energy.

## How does the Arrhenius equation become a straight line?

**Taking the natural logarithm of the Arrhenius equation turns the
exponential into a line, and that is where the practical value is:**

$$
\ln k = \ln A - \frac{E_a}{R}\frac{1}{T}
$$

**A plot of $\ln k$ against $1/T$ is a straight line, with a slope
of $-E_a/R$ and an intercept of $\ln A$.** Two rate constants at two
temperatures give you the activation energy without any plotting at all.

**That is the two-point method, and it is the calculation worth
having.**

## How do you use the two-point method?

Suppose a reaction has a rate constant of
$1.6 \times 10^{-3}\ \text{s}^{-1}$ at 300 K and
$5.6 \times 10^{-3}\ \text{s}^{-1}$ at 320 K.

**The two-point form of the Arrhenius equation comes from subtracting
the two logarithmic equations:**

$$
\ln\left(\frac{k_2}{k_1}\right) = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

**Step one, the ratio of the constants.**

$$
\frac{k_2}{k_1} = \frac{5.6 \times 10^{-3}}{1.6 \times 10^{-3}} = 3.5
$$

**Step two, the logarithm.**

$$
\ln 3.5 = 1.253
$$

**Step three, the reciprocal temperatures.**

$$
\frac{1}{300} = 3.3333 \times 10^{-3}\ \text{K}^{-1} \qquad \frac{1}{320} = 3.1250 \times 10^{-3}\ \text{K}^{-1}
$$

**Their difference is:**

$$
3.3333 \times 10^{-3} - 3.1250 \times 10^{-3} = 2.0833 \times 10^{-4}\ \text{K}^{-1}
$$

**Step four, solve for $E_a$.**

$$
E_a = \frac{R \ln(k_2/k_1)}{1/T_1 - 1/T_2} = \frac{(8.314)(1.253)}{2.0833 \times 10^{-4}}
$$

$$
E_a = \frac{10.42}{2.0833 \times 10^{-4}} = 5.00 \times 10^4\ \text{J mol}^{-1} = 50.0\ \text{kJ mol}^{-1}
$$

**That is the activation energy of the reaction, and it is a sensible
number.** Typical activation energies for ordinary chemical reactions run
from about 20 to 200 kJ/mol.

**Now the prediction, which is where the equation earns its keep.**
What is the rate constant at 340 K?

$$
\ln\left(\frac{k_3}{k_2}\right) = \frac{E_a}{R}\left(\frac{1}{320} - \frac{1}{340}\right)
$$

$$
\ln\left(\frac{k_3}{k_2}\right) = \frac{50{,}000}{8.314}\left(3.1250 \times 10^{-3} - 2.9412 \times 10^{-3}\right) = 6014 \times 1.8382 \times 10^{-4} = 1.106
$$

$$
k_3 = 5.6 \times 10^{-3} \times e^{1.106} = 5.6 \times 10^{-3} \times 3.02 = 1.69 \times 10^{-2}\ \text{s}^{-1}
$$

**The rate constant triples over those 20 K, which is a factor of about
1.7 for each 10 K.** The rule of 2 to 3 for every 10 °C belongs to
reactions with activation energies between about 55 and 85 kJ/mol.

## How does a catalyst speed a reaction up?

**Now the energetic picture.** A reaction happens in steps, and
each step has its own barrier. The slowest step is the rate-determining
one, and the energy you must put in to get over that barrier is the
activation energy.

**In general, a reaction goes faster with a catalyst because the
catalyst provides an alternative reaction pathway with a lower
activation energy than the uncatalyzed one.** The catalyst is used in
one step and regenerated in another.

**The mechanism matters, and here is a worked example.** The reaction
$2\mathrm{SO_2} + \mathrm{O_2} \rightarrow 2\mathrm{SO_3}$ can be catalyzed by adding nitric oxide,
and it happens in two steps:

$$
2\mathrm{NO} + \mathrm{O_2} \rightarrow 2\mathrm{NO_2} \quad \text{(rate-determining)}
$$

$$
\mathrm{NO_2} + \mathrm{SO_2} \rightarrow \mathrm{NO} + \mathrm{SO_3} \quad \text{(fast)}
$$

**The overall rate is the rate of the slow step, $v = k_1[\mathrm{NO}]^2[\mathrm{O_2}]$.**
The rate law contains the concentration of the catalyst, which is a clue
that the catalyst is involved in the slow step.

**A catalyst does one more thing that matters.** Catalysts enable
pathways that differ from those of uncatalyzed reactions, and these
pathways have lower activation energy. Consequently, more molecular
collisions have the energy needed to reach the transition state.
**Crucially, catalysts do not change the extent of a reaction.** They
have no effect on the position of equilibrium. They get the reaction to
equilibrium faster, and nothing more.

**The everyday examples are worth knowing.** Heterogeneous catalysis
puts the reaction on a surface, as when hydrogen and oxygen react on a
metal catalyst. The catalytic converter in a car works on this principle, with platinum and palladium surfaces helping carbon monoxide
and unburned fuel to oxidize, and rhodium helping nitrogen oxides to
turn back into nitrogen.

**Enzymes are the other great family.** They are biological
catalysts, enormously selective, and they work by stabilizing the
transition state, which is the same thing as lowering the barrier.

## Your turn

**A reaction has $k = 4.0 \times 10^{-3}\ \text{s}^{-1}$ at 300 K and
$1.6 \times 10^{-2}\ \text{s}^{-1}$ at 340 K. What is the activation
energy?** $\ln(4) = 1.386$, and $1/300 - 1/340 = 3.9216 \times 10^{-4}$,
so $E_a = (8.314)(1.386)/(3.9216 \times 10^{-4}) = 29.4$ kJ/mol.

**Does a catalyst change the equilibrium constant?** No. It changes the
rate at which equilibrium is reached, not where it sits.

**What does the pre-exponential factor $A$ represent?** The frequency
of collisions with the correct orientation, and it is the ceiling on how
fast the reaction could go however favorable the energy.

**Why does the rate of a reaction roughly double for every 10 °C?**
Because the fraction of collisions with energy above the activation
barrier, $\exp(-E_a/RT)$, grows quickly with temperature.

**A catalyst lowers the activation energy from 80 to 50 kJ/mol. What
happens to the rate at 300 K?** The exponential factor changes from
$\exp(-80{,}000/(8.314 \times 300)) = 1.18 \times 10^{-14}$ to
$\exp(-50{,}000/(8.314 \times 300)) = 1.97 \times 10^{-9}$, so the reaction
is about 170,000 times faster.

## What to take away

The rate constant of almost every reaction follows $k = A\exp(-E_a/RT)$,
and the logarithm of that is a straight line against $1/T$, which is how
activation energies are measured from two rate constants. Warming leaves
the barrier where it is and raises the share of collisions that clear
it. A catalyst opens a different pathway with a lower barrier, and it
leaves the position of equilibrium alone.
