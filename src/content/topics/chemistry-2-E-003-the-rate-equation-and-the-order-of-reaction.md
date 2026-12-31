---
title: "The Rate Equation and the Order of Reaction"
level: 5
subject: chemistry
unit: "E"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The order of a reaction is not written in the equation, and only an experiment can tell you what it is."
---
What describes how fast a reaction goes? A rate equation puts a number
on it. Hydrogen and chlorine can sit together quietly in the dark and
explode the moment sunlight falls on them, while hydrogen and nitrogen
react so slowly that a factory needs heat, pressure and a catalyst to
make anything.

In both cases the chemical equation is simple, and in neither case does
it tell you the speed.

## What is the rate equation?

**The way to describe a speed quantitatively is a rate equation.**
The rate equation is an empirical mathematical expression for the reaction
rate in terms of concentrations of chemical species and constant
parameters, normally rate coefficients and partial orders of reaction.

**The usual form is a power law:**

$$
\text{rate} = k[A]^x[B]^y
$$

**The exponents x and y are the partial orders of reaction for A and
B, and the overall order is the sum of the exponents.** These are often
positive integers, but they may also be zero, fractional, or negative.

**The constant k is the reaction rate constant, and it is the number
that belongs to the reaction.** Its value may depend on temperature, ionic
strength, surface area, or light irradiation.

**Here is the sentence that separates this from arithmetic.** The
order of reaction is the exponent to which the concentration of a
particular reactant is raised, and it quantifies the degree to which the
rate depends on that concentration.

**The crucial point: for an elementary, single-step reaction the
orders equal the stoichiometric coefficients, and for anything else they
usually do not.** Multi-step reactions may or may not match their
stoichiometric coefficients, so the order must be measured.

**That is the whole reason the order has to be measured.** The
equation tells you what is consumed, not what governs how fast.

## How is reaction rate defined?

**The formal definition of reaction rate handles a subtlety that
matters when the coefficients differ.** For a reaction
aA + bB → pP + qQ in a closed system at constant volume:

$$
\nu = -\frac{1}{a}\frac{d[A]}{dt} = -\frac{1}{b}\frac{d[B]}{dt} = \frac{1}{p}\frac{d[P]}{dt} = \frac{1}{q}\frac{d[Q]}{dt}
$$

**The stoichiometric numbers are included so that the defined rate is
independent of which species is chosen for measurement.** If a = 1 and
b = 3, then B is consumed three times more rapidly than A, but the rate
as defined is the same number either way.

**The units of the rate are mol dm⁻³ s⁻¹, and the IUPAC recommends
that the unit of time should always be the second.**

## How is the order found in a worked example?

You run the reaction several times, changing one concentration at a time, and measure the initial rate each time.

**Suppose the results are these:**

| Experiment | [A] (mol dm⁻³) | [B] (mol dm⁻³) | Rate (mol dm⁻³ s⁻¹) |
|---|---|---|---|
| 1 | 0.100 | 0.100 | 1.00×10⁻³ |
| 2 | 0.200 | 0.100 | 4.00×10⁻³ |
| 3 | 0.200 | 0.200 | 8.00×10⁻³ |

**Compare experiments 1 and 2.** The concentration of A has doubled
and the concentration of B has not changed, and the rate has gone up by a
factor of four.

$$
2^x = 4 \quad \Rightarrow \quad x = 2
$$

**Compare experiments 2 and 3.** The concentration of B has doubled
and the concentration of A has not changed, and the rate has doubled.

$$
2^y = 2 \quad \Rightarrow \quad y = 1
$$

**The rate equation for this reaction is rate = k[A]²[B], so the
overall order is 2 + 1 = 3.** With it you can predict what happens to the rate when you change the concentrations.

**Now get k, using experiment 1:**

$$
k = \frac{1.00\times10^{-3}}{(0.100)^2(0.100)} = \frac{1.00\times10^{-3}}{1.00\times10^{-3}} = 1.00\ \text{dm}^6\,\text{mol}^{-2}\,\text{s}^{-1}
$$

**Check it against experiment 3, because a rate constant that only
fits one experiment is not a rate constant:**

$$
k = \frac{8.00\times10^{-3}}{(0.200)^2(0.200)} = \frac{8.00\times10^{-3}}{8.00\times10^{-3}} = 1.00\ \text{dm}^6\,\text{mol}^{-2}\,\text{s}^{-1}
$$

**It agrees, and the units of k follow from the order.** For a
third-order reaction k carries units of dm⁶ mol⁻² s⁻¹, and you can
check that in the equation: mol dm⁻³ s⁻¹ divided by (mol dm⁻³)³ gives
dm⁶ mol⁻² s⁻¹.

**There is a logarithmic way to do the same job, and it is more
honest about the uncertainty.** Taking the natural logarithm of the
power-law rate equation gives:

$$
\ln v = x\ln[A] + \text{constant}
$$

**A plot of ln v against ln[A] is a straight line whose slope is
the order x.** The same trick works for the other reactant.

## What do zero order, first order, and half-lives mean?

**The orders that come up most often have shapes you can recognize at
a glance.**

**A zero-order reaction has a rate that does not depend on the
concentration of the reactant at all:**

$$
-\frac{d[A]}{dt} = k[A]^0 = k
$$

**The concentration then falls off linearly with time, and the unit
of k is mol dm⁻³ s⁻¹.** This may occur when there is a bottleneck which
limits the number of reactant molecules that can react at the same time,
for example if the reaction requires contact with an enzyme or a
catalytic surface. Many enzyme-catalyzed reactions are zero order,
provided that the reactant concentration is much greater than the enzyme
concentration, so that the enzyme is saturated. The oxidation of ethanol
to acetaldehyde by liver alcohol dehydrogenase is zero order in ethanol.

**A first-order reaction has a rate that depends only on the
concentration of the reactant to the first power**, and the integrated
rate law is:

$$
\ln[A] = \ln[A]_0 - kt
$$

**The plot of ln[A] against time is a straight line, and the first-order
rate law is confirmed if ln[A] is in fact a linear function of time, in which case the rate constant k is equal to the slope with sign
reversed.**

**The half-life of a first-order reaction is fixed, and that is the
useful property.** The half-life is independent of the starting
concentration and is given by:

$$
t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}
$$

**Radioactive decay follows the same mathematics as a first-order
reaction**, because in both of them the same fraction of what is left
disappears in every second.

**The other orders have their own half-life formulas, and they are not
fixed.** For a zero-order reaction t₁/₂ = [A]₀/2k, for a second-order reaction
t₁/₂ = 1/(k[A]₀), and for a third-order reaction t₁/₂ =
3/(2k[A]₀²).

**Fractional orders happen, and they usually mean something special.**
The pyrolysis of acetaldehyde, CH₃CHO, into methane and carbon monoxide
proceeds with an order of 1.5, and a fractional order often indicates a
chain reaction or some other complex mechanism.

## Your turn

**The rate doubles when the concentration of A doubles and nothing
else changes. What is the order with respect to A?** 1, because 2¹ = 2.

**The rate goes up fourfold when [A] doubles. What is the order, and
what is the order of the whole reaction if the order in B is 1?** The
order in A is 2, and the overall order is 3.

**A reaction is first order with a rate constant of 2.50×10⁻⁴ s⁻¹.
What is its half-life?** 0.693/(2.50×10⁻⁴) = 2772 s, which is 46.2
minutes.

**Why does the half-life of a first-order reaction not depend on the
starting concentration, while that of a zero-order reaction does?** In a
first-order reaction the rate falls in step with the amount left, so
every halving takes the same time. In a zero-order reaction the rate is
constant, so it takes longer to use up half of a large amount than half
of a small one.

**A reaction is catalyzed by an enzyme. Under what conditions does it
become zero order?** When the substrate concentration is much greater
than the enzyme concentration, so that the enzyme is saturated and becomes
the bottleneck.

## What to take away

The rate equation is an experimental fact, not a piece of bookkeeping: the
order of a reaction cannot be deduced from the stoichiometry and must be
measured. **In the worked example the rate went up fourfold when [A]
doubled and twofold when [B] doubled, giving rate = k[A]²[B] and an
overall order of 3.** The order tells you which concentrations to
change, while the half-life formulas tell you how long to wait.
