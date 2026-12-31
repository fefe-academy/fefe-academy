---
title: "The Rate Equation, Orders, and Half-Lives"
level: 5
subject: chemistry
unit: "E"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The order of a reaction is something you measure, because the equation cannot tell you. It says how the speed responds when you change a concentration."
---
Why can two reactions whose equations look alike run at completely
different speeds? The equation only says what goes in and what comes
out. The speed follows a separate rule, the rate law, and you have to
find that rule by experiment.

## What does a rate equation actually say?

**In chemistry, the rate equation (also known as the rate law) is a function that relates the rate of a chemical reaction to the concentrations of the reactants.**

**For many reactions, the initial rate is given by a power law such as:**

$$
v_0 = k[\mathrm{A}]^x[\mathrm{B}]^y
$$

**The exponents x and y are the partial orders of reaction for A and B
respectively, and the overall reaction order is the sum of the exponents.
These are often positive integers, but they may also be zero, fractional,
or negative.**

**The single most important sentence in this lesson is the next one.** The rate law generally cannot be deduced from the chemical equation and must be determined by experiment.

**That is worth sitting with, because it feels wrong.** You can look at 2H₂ + O₂ → 2H₂O and you would expect the rate to depend on the square of the hydrogen concentration. It does not. The rate law is a separate experimental fact about the mechanism.

**There is one special case where you can predict it.** In a dilute solution, an elementary reaction (one having a single step with a single transition state) is empirically found to obey the law of mass action, which predicts that the rate depends only on the concentrations of the reactants, raised to the powers of their stoichiometric coefficients.

**That difference is what makes the study of mechanisms possible.** If
the observed rate law does not match the stoichiometry, the reaction
cannot be a single step, and you have your first clue about what is
really happening.

## How is the rate defined with stoichiometry?

**The definition of the rate needs the stoichiometric coefficients, because a reaction that produces two moles of product for every mole of reactant consumed has a rate of change of product that is twice the rate of change of reactant.**

For a reaction taking place in a closed system at constant temperature and volume, without the intervention of any other physical effects, the reaction rate can be defined as the rate of change of the extent of reaction:

$$
v = \frac{1}{\nu_i}\frac{d[\mathrm{X}_i]}{dt}
$$

where $\nu_i$ is the stoichiometric coefficient for chemical $X_i$, with a
negative sign for a reactant.

**That definition is what makes the rate a single number rather than a collection of them.**

## How does the method of initial rates work?

**There are three standard ways to find the order, and the first one
is the one you will use most.**

**The method of initial rates works by changing one concentration at a time and measuring the initial rate of the reaction.**

$$
\ln v_0 = \ln k + x\ln[\mathrm{A}] + y\ln[\mathrm{B}] + \cdots
$$

**A plot of $\ln v_0$ against $\ln[\mathrm{A}]$ is a straight line whose slope is the order in A,** and if the line is straight then the power law assumption holds.

**The alternative is the integral method, which verifies rather than discovers.** For a first-order reaction the integrated rate law is:

$$
\ln[\mathrm{A}] = -kt + \ln[\mathrm{A}]_0
$$

**The first-order rate law is confirmed if $\ln[\mathrm{A}]$ is in
fact a linear function of time, in which case the rate constant k is
equal to the slope with sign reversed.**

**The third way is the method of flooding, or of isolation, of Ostwald.** In this method the concentration of one reactant is measured with all other reactants in large excess so that their concentration remains essentially constant, which reduces the rate law to:

$$
v_0 = k' \cdot [\mathrm{A}]^x \quad \text{with} \quad k' = k \cdot [\mathrm{B}]^y
$$

**You use it when several reactants take part**, because it lets you
study one of them at a time.

## How do you find a fractional order?

**The reaction is hydrogen with bromine, H₂ + Br₂ → 2HBr, and its rate
law is a strange one, with a half-power dependence on bromine.** The
rates below are taken at the very start, before any hydrogen bromide has
built up to slow the reaction.

The data are:

| Experiment | [H₂] (mol dm⁻³) | [Br₂] (mol dm⁻³) | Rate (mol dm⁻³ s⁻¹) |
|---|---|---|---|
| 1 | 0.100 | 0.400 | 1.00×10⁻⁵ |
| 2 | 0.200 | 0.400 | 2.00×10⁻⁵ |
| 3 | 0.100 | 0.100 | 5.00×10⁻⁶ |

**The first comparison is the easy one.** Between experiments 1 and 2
the bromine concentration is unchanged and the hydrogen concentration
doubles, and the rate doubles too.

$$
2^x = 2 \quad \Rightarrow \quad x = 1
$$

**The second comparison is the awkward one.** Between experiments 1 and
3 the hydrogen concentration is unchanged and the bromine concentration
drops by a factor of four, while the rate halves.

$$
\left(\frac{1}{4}\right)^y = \frac{1}{2}
$$

**Taking logarithms of both sides is the only clean way through it:**

$$
y \ln\frac{1}{4} = \ln\frac{1}{2}
$$

$$
y = \frac{\ln(1/2)}{\ln(1/4)} = \frac{-0.6931}{-1.3863} = 0.5
$$

**The rate law is:**

$$
v_0 = k[\mathrm{H_2}][\mathrm{Br_2}]^{1/2}
$$

**Now the rate constant, using experiment 1:**

$$
k = \frac{1.00\times10^{-5}}{(0.100)(0.400)^{1/2}} = \frac{1.00\times10^{-5}}{0.100 \times 0.63246} = 1.58\times10^{-4}
$$

**The units of k follow from the overall order, which is 1 + 0.5 =
1.5.** The rate has units of mol dm⁻³ s⁻¹ and each concentration has
units of mol dm⁻³, so k carries $\text{dm}^{3/2}\,\text{mol}^{-1/2}\,\text{s}^{-1}$.

**It is worth checking the constant against a second experiment, because a rate constant that does not repeat is not a rate constant.**

$$
k = \frac{2.00\times10^{-5}}{(0.200)(0.400)^{1/2}} = \frac{2.00\times10^{-5}}{0.200 \times 0.63246} = 1.58\times10^{-4}
$$

**It agrees.**

**A fractional order carries a message.** It often indicates a chain
reaction or some other complex mechanism, because a single elementary
collision between two molecules cannot produce a half-power dependence.

## Why do half-lives differ?

**The integrated forms of the rate law are what you use when you want
to know how long something will take, and the half-life is the summary
statistic.**

**The half-life of a first-order reaction is fixed, and that is the useful property.**

$$
t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}
$$

**The other orders have their own half-life formulas, and they are not
fixed.** For a zero-order reaction $t_{1/2} = [A]_0/(2k)$, for a
second-order reaction $t_{1/2} = 1/(k[A]_0)$, and for a third-order
reaction, with rate $k[A]^3$, $t_{1/2} = 3/(2k[A]_0^2)$.

**The units of k for each order follow from the rate equation**, and
that is worth writing out once:

| Order | Rate law | Integrated law | Units of k |
|---|---|---|---|
| Zero | $-d[A]/dt = k$ | $[A] = [A]_0 - kt$ | mol dm⁻³ s⁻¹ |
| First | $-d[A]/dt = k[A]$ | $[A] = [A]_0 e^{-kt}$ | s⁻¹ |
| Second | $-d[A]/dt = k[A]^2$ | $1/[A] = 1/[A]_0 + kt$ | dm³ mol⁻¹ s⁻¹ |
| nth | $-d[A]/dt = k[A]^n$ | — | varies |

**Zero-order reactions are more common than you might expect.** This may
occur when there is a bottleneck which limits the number of reactant
molecules that can react at the same time, for example if the reaction
requires contact with an enzyme or a catalytic surface. Many
enzyme-catalyzed reactions are zero order, provided that the reactant
concentration is much greater than the enzyme concentration, so that the
enzyme is saturated.

## Your turn

**Why can the rate law not be deduced from the balanced equation?** Because the overall equation is a sum of elementary steps, and only for a single-step reaction does the rate law follow the stoichiometry.

**The rate goes up eightfold when [A] doubles. What is the order in A?** 3, because $2^3 = 8$.

**In the hydrogen and bromine example, what is the overall order of the
reaction?** 1 + 0.5 = 1.5, and the units of k are $\text{dm}^{3/2}\,\text{mol}^{-1/2}\,\text{s}^{-1}$.

**A second-order reaction has a rate constant of $0.25\ \text{dm}^3\ \text{mol}^{-1}\ \text{s}^{-1}$ and starts at $0.10\ \text{mol dm}^{-3}$. What is its half-life, and what is different about it?** $t_{1/2} = 1/(k[A]_0) = 1/(0.25 \times 0.10) = 40$ s. What is different is that it depends on the starting concentration: halve the concentration and the half-life doubles, where a first-order half-life would not move at all.

**Why is the half-life of a first-order reaction independent of the
starting concentration while a zero-order reaction's is not?** In a
first-order reaction the rate falls in step with the amount left, so
every halving takes the same time. In a zero-order reaction the rate is
constant, so half of a large amount takes longer to use up than half of
a small one.

## What to take away

The rate equation has to be found by experiment, and only for a
genuinely elementary step does it follow the stoichiometry of the
equation. Orders can be zero, fractional or negative, and a fractional
order is usually a sign of a complex mechanism. The method of initial
rates finds the order, the integral method verifies it, and the
integrated rate laws give the half-lives that tell you how long to wait.
