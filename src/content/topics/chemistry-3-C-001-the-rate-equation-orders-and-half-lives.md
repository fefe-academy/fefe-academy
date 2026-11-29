---
title: "The Rate Equation, Orders, and Half-Lives"
level: 3
subject: chemistry
unit: "C"
order: 1
status: "available"
video: null
duration: null
cover: "The order of a reaction is not something you read off the equation. It is something you measure, and it is the difference between a reaction that takes a second and one that takes a year."
---
Two reactions can have identical equations and completely different speeds.
And the reason is not the chemistry of the bonds, it is the shape of the
rate law that sits underneath.

## What a rate equation actually says

**In chemistry, the rate equation (also known as the rate law or empirical
differential mathematical expression) is an empirical differential
mathematical expression for the reaction rate of a given reaction in terms
of concentrations of chemical species and constant parameters (normally
rate coefficients and partial orders of reaction) only.**

**And for many reactions, the initial rate is given by a power law such as:**


$$
v_0 = k[\mathrm{A}]^x[\mathrm{B}]^y
$$


**And the exponents x and y are the partial orders of reaction for A and B
respectively, and the overall reaction order is the sum of the exponents.
These are often positive integers, but they may also be zero, fractional,
or negative.**

**And the single most important sentence in this lesson is the next one.**
The rate law generally cannot be deduced from the chemical equation and
must be determined by experiment.

**And that is worth sitting with, because it feels wrong.** You can look at
2H₂ + O₂ → 2H₂O and you would expect the rate to depend on the square
of the hydrogen concentration. It does not. The rate law is a separate
experimental fact about the mechanism of the reaction, and the mechanism
is not visible in the overall equation.

**And there is one special case where you can predict it.** In a dilute
solution, an elementary reaction (one having a single step with a single
transition state) is empirically found to obey the law of mass action.
This predicts that the rate depends only on the concentrations of the
reactants, raised to the powers of their stoichiometric coefficients.

**And that difference is what makes the study of mechanisms possible.** If
the observed rate law does not match the stoichiometry, the reaction
cannot be a single step, and you have found the first clue about what is
really happening.

## The rate itself, with the stoichiometry in it

**And the definition of the rate needs the stoichiometric coefficients,
because a reaction that produces two moles of product for every mole of
reactant consumed has a rate of change of product that is twice the rate
of change of reactant.**

For a reaction taking place in a closed system at constant temperature
and volume, without a build-up of reaction intermediates, the reaction
rate v is defined as:


$$
v = \frac{1}{\nu_i}\frac{d[\mathrm{X}_i]}{dt}
$$


where $\nu_i$ is the stoichiometric coefficient for chemical $X_i$, with a
negative sign for a reactant.

**And that definition is what makes the rate a single number rather than a
collection of them**, and it is why the rate is the same whether you
measure it by following a reactant disappearing or a product appearing.

## The method of initial rates

**And there are three standard ways to find the order, and the first one
is the one you will use most.**

**The method of initial rates works by changing one concentration at a
time and measuring the initial rate each time.** The natural logarithm of
the power-law rate equation is:


$$
\ln v_0 = \ln k + x\ln[\mathrm{A}] + y\ln[\mathrm{B}] + \cdots
$$


**And so a plot of $\ln v_0$ against $\ln[\mathrm{A}]$ is a straight line
whose slope is the order x.** The same trick works for the other reactant,
and the logarithm is what makes the uncertainty honest.

**And the alternative is the integral method, which the article calls the
integrated rate law approach and which verifies rather than discovers.**
For a first-order reaction the integrated rate law is:


$$
\ln[\mathrm{A}] = -kt + \ln[\mathrm{A}]_0
$$


**And the first-order rate law is confirmed if $\ln[\mathrm{A}]$ is in
fact a linear function of time, in which case the rate constant k is
equal to the slope with sign reversed.**

**And the third way is the method of flooding, or of isolation, of
Ostwald.** In this method the concentration of one reactant is measured
with all other reactants in large excess so that their concentration
remains essentially constant, which reduces the rate law to:


$$
v_0 = k' \cdot [\mathrm{A}]^x \quad \text{with} \quad k' = k \cdot [\mathrm{B}]^y
$$


**And it is the method of choice when the reaction is fast**, because it
lets you isolate the reactant you care about.

## Worked calculation: a fractional order

**And here is a worked example with a twist, because the order is not an
integer and you have to find it with logarithms rather than by inspection.**

**And the reaction is the decomposition of phosgene, and the measured rate
law is a genuinely strange one, with a half-power dependence on chlorine.**

The data are:

| Experiment | [COCl₂] (mol dm⁻³) | [Cl₂] (mol dm⁻³) | Rate (mol dm⁻³ s⁻¹) |
|---|---|---|---|
| 1 | 0.100 | 0.400 | 1.00×10⁻⁵ |
| 2 | 0.200 | 0.400 | 4.00×10⁻⁵ |
| 3 | 0.100 | 0.100 | 5.00×10⁻⁶ |

**And the first comparison is the easy one.** Between experiments 1 and 2
the chlorine concentration is unchanged and the phosgene concentration
doubles, and the rate goes up by a factor of four. So:


$$
2^x = 4 \quad \Rightarrow \quad x = 2
$$


**And the second comparison is the awkward one.** Between experiments 1 and
3 the phosgene concentration is unchanged and the chlorine concentration
drops by a factor of four, while the rate halves. So:


$$
\left(\frac{1}{4}\right)^y = \frac{1}{2}
$$


**And taking logarithms of both sides is the only clean way through it:**


$$
y \ln\frac{1}{4} = \ln\frac{1}{2}
$$



$$
y = \frac{\ln(1/2)}{\ln(1/4)} = \frac{-0.6931}{-1.3863} = 0.5
$$


**And so the rate law is:**


$$
v_0 = k[\mathrm{COCl_2}]^2[\mathrm{Cl}_2]^{1/2}
$$


**And now the rate constant, using experiment 1:**


$$
k = \frac{1.00\times10^{-5}}{(0.100)^2(0.400)^{1/2}} = \frac{1.00\times10^{-5}}{0.0100 \times 0.63246} = 1.58\times10^{-3}
$$


**And the units of k follow from the overall order, which is 2 + 0.5 =
2.5.** The rate is in mol dm⁻³ s⁻¹ and the concentration term is
(mol dm⁻³)²·⁵, so k carries units of dm⁴·⁵ mol⁻¹·⁵ s⁻¹.

**And it is worth checking the constant against a second experiment, because
a rate constant that only fits one experiment is not a rate constant:**


$$
k = \frac{4.00\times10^{-5}}{(0.200)^2(0.400)^{1/2}} = \frac{4.00\times10^{-5}}{0.0400 \times 0.63246} = 1.58\times10^{-3}
$$


**And it agrees.**

**And a fractional order is not a rounding error, it is a message.** The
decomposition of phosgene to carbon monoxide and chlorine has order 1 with
respect to phosgene itself and 0.5 with respect to chlorine, and a
fractional order often indicates a chain reaction or some other complex
mechanism, because a single elementary collision between two molecules
cannot produce a half-power dependence.

## Half-lives, and why they differ

**And the integrated forms of the rate law are what you use when you want
to know how long something will take, and the half-life is the summary
statistic.**

**And the half-life of a first-order reaction is fixed, and that is the
useful property.** It is independent of the starting concentration and is
given by:


$$
t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k}
$$


**And the other orders have their own half-life formulas, and they are not
fixed.** For a zero-order reaction $t_{1/2} = [A]_0 / 2k$, for a
second-order reaction $t_{1/2} = 1/(k[A]_0)$, and for a third-order
reaction $t_{1/2} = 1/(k[A]_0^2)$.

**And the units of k for each order follow from the rate equation**, and
that is worth writing out once:

| Order | Rate law | Integrated law | Units of k |
|---|---|---|---|
| Zero | $-d[A]/dt = k$ | $[A] = [A]_0 - kt$ | mol dm⁻³ s⁻¹ |
| First | $-d[A]/dt = k[A]$ | $[A] = [A]_0 e^{-kt}$ | s⁻¹ |
| Second | $-d[A]/dt = k[A]^2$ | $1/[A] = 1/[A]_0 + kt$ | dm³ mol⁻¹ s⁻¹ |
| nth | $-d[A]/dt = k[A]^n$ | — | varies |

**And a zero-order reaction is not a strange case, it is a common one.**
This may occur when there is a bottleneck which limits the number of
reactant molecules that can react at the same time, for example if the
reaction requires contact with an enzyme or a catalytic surface. Many
enzyme-catalyzed reactions are zero order, provided that the reactant
concentration is much greater than the enzyme concentration, so that the
enzyme is saturated. The oxidation of ethanol to acetaldehyde by liver
alcohol dehydrogenase is zero order in ethanol.

## Your turn

**A: why can the rate law not be deduced from the balanced equation?**
Because the overall equation is a sum of elementary steps, and only for a
single-step reaction does the rate law follow the stoichiometry.

**A: the rate goes up eightfold when [A] doubles. What is the order in
A?** 3, because $2^3 = 8$.

**A: in the phosgene example, what is the overall order of the
reaction?** 2 + 0.5 = 2.5, and the units of k are dm⁴·⁵ mol⁻¹·⁵ s⁻¹.

**A: a reaction is first order with a rate constant of 2.50×10⁻⁴ s⁻¹.
What is its half-life?** 0.693/2.50×10⁻⁴ = 2772 s, which is 46.2 minutes.

**A: why is the half-life of a first-order reaction independent of the
starting concentration while a zero-order reaction's is not?** For a
zero-order reaction the rate is constant, so the time to consume half of
a large amount is longer than of a small one.

## What to take away

The rate equation is an experimental fact about the mechanism, not a piece
of bookkeeping about the equation, and only for a genuinely elementary
step does it follow the stoichiometry. Orders can be zero, fractional or
negative, and a fractional order is usually a sign of a complex mechanism.
The method of initial rates finds the order, the integral method verifies
it, and the integrated rate laws give the half-lives that tell you how
long to wait.
