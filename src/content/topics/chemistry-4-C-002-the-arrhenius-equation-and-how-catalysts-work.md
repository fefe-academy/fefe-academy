---
title: "The Arrhenius Equation and How Catalysts Work"
level: 4
subject: chemistry
unit: "C"
order: 2
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Every rate constant depends on temperature in the same way, and that dependence is a straight line you can draw."
---
A rate constant is not a constant. It changes with temperature, and it
changes a lot: a reaction that goes reasonably fast in a warm flask can be
glacially slow in a cold one.

The dependence is not a mystery. It has a name, a formula, and a
straight-line graph.

## The equation

**And in physical chemistry, the Arrhenius equation is a formula for the
temperature dependence of reaction rates.** In 1889, while working with
Wilhelm Ostwald at Leipzig University, Svante Arrhenius proposed the
equation on the basis of the work of Dutch chemist Jacobus Henricus van
't Hoff.

**And the equation describes the exponential dependence of the rate constant
of a chemical reaction on the absolute temperature:**


$$
k = A e^{-E_a/RT} = A\exp\left(-\frac{E_a}{RT}\right)
$$


**And every piece of it means something.**

- **$k$ is the rate constant, the frequency of collisions resulting in a
  reaction.**
- **$T$ is the absolute temperature, in kelvin.**
- **$A$ is the pre-exponential factor, also called the Arrhenius factor or
  frequency factor.**
- **$E_a$ is the molar activation energy for the reaction.**
- **$R$ is the universal gas constant, 8.314 J mol⁻¹ K⁻¹.**

**And the $A$ factor is worth understanding, because it is the collision
count.** Most simply, $k$ is the number of collisions that result in a
reaction per second, $A$ is the number of collisions occurring with the
proper orientation to react, and $\exp(-E_a/RT)$ is the probability that
any given collision will result in a reaction.

**And the temperature dependence arises because a greater fraction of
molecular collisions have sufficient energy to exceed the activation
barrier as temperature increases.**

**And the practical consequence is the rule every chemist quotes.** With
this equation it can be roughly estimated that the rate of reaction
increases by a factor of about 2 to 3 for every 10 °C rise in temperature,
for common values of activation energy.

## The straight line

**And taking the natural logarithm of the Arrhenius equation turns the
exponential into a line, and that is where the practical value is:**


$$
\ln k = \ln A - \frac{E_a}{R}\frac{1}{T}
$$


**And so a plot of $\ln k$ against $1/T$ is a straight line, with a slope
of $-E_a/R$ and an intercept of $\ln A$.** And two rate constants at two
temperatures give you the activation energy without any plotting at all.

**And that is the two-point method, and it is the calculation worth
having.**

## Worked calculation: the two-point method

**And here is a real pair of numbers.** For the decomposition of hydrogen
peroxide in solution, the rate constant is $1.6 \times 10^{-3}\ \text{s}^{-1}$
at 300 K and $5.6 \times 10^{-3}\ \text{s}^{-1}$ at 320 K.

**And the two-point form of the Arrhenius equation comes from subtracting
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


**And their difference is:**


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


**And that is the activation energy of the reaction, and it is a sensible
number.** Typical activation energies for ordinary chemical reactions run
from about 20 to 200 kJ/mol.

**And now the prediction, which is where the equation earns its keep.**
What is the rate constant at 340 K?


$$
\ln\left(\frac{k_3}{k_2}\right) = \frac{E_a}{R}\left(\frac{1}{320} - \frac{1}{340}\right)
$$



$$
\ln\left(\frac{k_3}{k_2}\right) = \frac{50000}{8.314}\left(3.1250 \times 10^{-3} - 2.9412 \times 10^{-3}\right) = 6013 \times 1.8382 \times 10^{-4} = 1.105
$$



$$
k_3 = 5.6 \times 10^{-3} \times e^{1.105} = 5.6 \times 10^{-3} \times 3.02 = 1.69 \times 10^{-2}\ \text{s}^{-1}
$$


**And so the rate constant roughly triples over those 20 K, and that is the
factor of 2 to 3 per 10 °C rule showing up in the numbers.**

**And now the energetic picture.** A reaction happens in steps, and
each step has its own barrier. The slowest step is the rate-determining
one, and the energy you must put in to get over that barrier is the
activation energy.

**And in general, chemical reactions occur faster in the presence of a
catalyst because the catalyst provides an alternative reaction mechanism,
reaction pathway having a lower activation energy than the noncatalyzed
mechanism.** And in catalyzed mechanisms, the catalyst is regenerated.

**And the mechanism matters, and here is a worked example.** The reaction
$2SO_2 + O_2 \rightarrow 2SO_3$ can be catalyzed by adding nitric oxide,
and it happens in two steps:


$$
2NO + O_2 \rightarrow 2NO_2 \quad \text{(rate-determining)}
$$


$$
NO_2 + SO_2 \rightarrow NO + SO_3 \quad \text{(fast)}
$$


**And the overall rate is the rate of the slow step, $v = 2k_1[NO]^2[O_2]$.**
And the rate law contains the concentration of the catalyst, which is a
clue that the catalyst is involved in the slow step.

**And a catalyst does one more thing that matters.** Catalysts enable
pathways that differ from those of uncatalyzed reactions, and these
pathways have lower activation energy. Consequently, more molecular
collisions have the energy needed to reach the transition state. And
crucially: **catalysts do not change the extent of a reaction.** They have
no effect on the position of equilibrium. They get the reaction to
equilibrium faster, and nothing more.

**And the everyday examples are worth knowing.** Heterogeneous catalysis
puts the reaction on a surface, as when hydrogen and oxygen react on a
metal catalyst, and the catalytic converter in a car works on this
principle, with platinum and palladium surfaces providing alternate
pathways with lower barriers for the oxidation of carbon monoxide and
nitrogen oxides.

**And enzymes are the other great family.** They are biological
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
barrier, $\exp(-E_a/RT)$, grows with temperature.

**A catalyst lowers the activation energy from 80 to 50 kJ/mol. What
happens to the rate at 300 K?** The exponential factor changes from
$\exp(-80000/(8.314 \times 300)) = 1.18 \times 10^{-14}$ to
$\exp(-50000/(8.314 \times 300)) = 1.97 \times 10^{-9}$, so the reaction
is about 170,000 times faster.

## What to take away

The rate constant of almost every reaction follows
$k = A\exp(-E_a/RT)$, and the logarithm of that is a straight line against
$1/T$, which is how activation energies are measured from two rate
constants. A catalyst works by opening a different pathway with a lower
barrier, and because the barrier is what the temperature acts on, a
catalyst and a temperature rise do the same kind of thing.