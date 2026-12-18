---
title: "Finding the Order of a Reaction"
level: 4
subject: chemistry
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "The coefficients in the equation are a guess. The order of the reaction is a measurement, and it has to be measured."
---
Ask a chemist how fast a reaction is and you will usually get a rate
constant. Ask what that constant means and you will get an order of
reaction, a number that says how the rate depends on the concentrations.

And the number you will not get is one you can read off the equation. The
order has to be measured.

## The rate equation

**And the rate equation is an empirical differential mathematical
expression for the reaction rate of a given reaction in terms of
concentrations of chemical species and constant parameters, normally rate
coefficients and partial orders of reaction.** A common form is a power
law:


$$
v_0 = k[A]^x[B]^y
$$


**And $[A]$ and $[B]$ are the molar concentrations of the species A and B,
usually in moles per liter.** The exponents $x$ and $y$ are the partial
orders of reaction for A and B respectively, and the overall reaction order
is the sum of the exponents. And these are often positive integers, but
they may also be zero, fractional, or negative.

**And the order of reaction is a number which quantifies the degree to
which the rate of a chemical reaction depends on concentrations of the
reactants.** In other words, the order of reaction is the exponent to
which the concentration of a particular reactant is raised.

**And here is the rule that catches people, and it is the reason this
topic is worth doing properly.**

**Elementary (single-step) reactions and reaction steps have reaction
orders equal to the stoichiometric coefficients for each reactant.**
However, complex (multi-step) reactions may or may not have reaction
orders equal to their stoichiometric coefficients. **This implies that the
order and the rate equation of a given reaction cannot be reliably deduced
from the stoichiometry and must be determined experimentally.**

**And when the experimental rate equation has been determined, it is often
of use for deduction of the reaction mechanism.** The order is a clue to
how the reaction actually happens at the molecular level.

## Finding the order by the initial-rate method

**And the standard way to measure the order is to run the reaction several
times with different starting concentrations and compare the initial
rates.** And the method is beautifully simple.

**And the key move is to design the experiments so that only one
concentration changes at a time.** If you compare two runs where [A]
doubles and [B] stays the same, then the ratio of the rates tells you
directly what power of [A] you are looking at:


$$
\frac{v_2}{v_1} = \left(\frac{[A]_2}{[A]_1}\right)^x
$$


**And if the rate doubles when [A] doubles, then $x = 1$.** If it
quadruples, $x = 2$. If it does not change at all, $x = 0$ and the
reaction is independent of that reactant.

## Worked calculation

**And here is a set of initial-rate data.** The reaction of iodine with
acetone in acidic solution, one of the classic rate experiments:


$$
CH_3COCH_3 + I_2 \rightarrow CH_3COCH_2I + HI
$$


**And the initial rates are these.**

| run | $[I_2]$ / mol dm⁻³ | $[CH_3COCH_3]$ / mol dm⁻³ | rate / mol dm⁻³ s⁻¹ |
|---|---|---|---|
| 1 | 0.0010 | 0.10 | $1.0 \times 10^{-6}$ |
| 2 | 0.0020 | 0.10 | $2.0 \times 10^{-6}$ |
| 3 | 0.0020 | 0.20 | $4.0 \times 10^{-6}$ |

**And the first thing to do is pick the pair of runs where only one
concentration differs.** Runs 1 and 2 have the same acetone, so they
give you the order in iodine.

**Step one, the order in iodine.** From run 1 to run 2, the iodine
concentration doubles and the rate doubles:


$$
\frac{v_2}{v_1} = \frac{2.0 \times 10^{-6}}{1.0 \times 10^{-6}} = 2 = \left(\frac{0.0020}{0.0010}\right)^x = 2^x
$$


**And so $2 = 2^x$, which means $x = 1$.** The reaction is first order in
iodine.

**Step two, the order in acetone.** From run 2 to run 3, the acetone
concentration doubles and the rate doubles:


$$
\frac{v_3}{v_2} = \frac{4.0 \times 10^{-6}}{2.0 \times 10^{-6}} = 2 = \left(\frac{0.20}{0.10}\right)^y = 2^y
$$


**And so $y = 1$ as well.** The reaction is first order in acetone.

**Step three, the overall order.** One plus one, so the reaction is second
order overall.

**Step four, the rate constant.** Use any of the three runs. Run 3 gives:


$$
k = \frac{v}{[I_2][CH_3COCH_3]} = \frac{4.0 \times 10^{-6}}{(0.0020)(0.20)} = 1.0 \times 10^{-2}\ \text{dm}^3\ \text{mol}^{-1}\ \text{s}^{-1}
$$


**And the units of $k$ are a useful check, because they follow from the
overall order.** For a first-order reaction the units of $k$ are
$	ext{s}^{-1}$, for a second-order reaction they are $	ext{dm}^3\,
	ext{mol}^{-1}\ 	ext{s}^{-1}$, and the general rule is that the units of
$k$ are the units of rate divided by the units of concentration raised to
the order.

**And you can check the constant against the other runs.** Run 1 gives
$k = 1.0 \times 10^{-6}/(0.0010 \times 0.10) = 1.0 \times 10^{-2}$, and run 2
gives the same. **And a $k$ that comes out the same from every run is the
proof that the orders you found are the right ones.**

**And notice what the rate equation says about the equation.** The
stoichiometric coefficients are 1 and 1, and the orders are 1 and 1. **And
that means this reaction might well be a single step**, which is not
something the equation alone can tell you.

## A worked example with a different answer

**And here is a case where the order is not what the equation suggests.**
The decomposition of hydrogen peroxide in solution:


$$
2H_2O_2 \rightarrow 2H_2O + O_2
$$


**And the measured rate equation is $v = k[H_2O_2]$, first order in
hydrogen peroxide and independent of everything else.** The coefficient in
the equation is 2, and the order is 1. **And that mismatch is the
chemical clue: the reaction cannot be a single step, because a single step
involving two molecules colliding would be second order.**

**And zero order is possible too, and it is worth knowing what it looks
like.** A reaction that is zero order in a reactant has a rate that does
not depend on its concentration at all, which happens when the rate is set
by something else entirely, such as the rate at which a surface is
available for a reaction to happen on.

**And fractional orders occur too.** In highly dilute solutions, such as at
concentrations below the micromolar level, molecular collisions are
primarily governed by diffusion, and the apparent reaction order deviates
from the stoichiometric expectation.

## Your turn

**The rate quadruples when one concentration doubles. What is the
order?** Order 2, because $4 = 2^x$ gives $x = 2$.

**A reaction is first order in A and zero order in B. What is the rate
equation?** $v = k[A]$. Doubling B changes nothing at all.

**What is the overall order of a reaction that is second order in A and
first order in B?** Three, and the units of $k$ are $\text{dm}^6\,
\text{mol}^{-2}\ \text{s}^{-1}$.

**Why can you not read the order of reaction off the balanced
equation?** Because the equation describes the overall change, while the
rate describes the individual step that is slow, and a multi-step reaction
can have any order at all.

**What does a rate constant of $2.5 \times 10^{-3}\ \text{s}^{-1}$ tell
you about the units?** The reaction is first order, because the units are
inverse seconds, and that is the signature of a first-order rate constant.

## What to take away

The rate equation is a measured thing, not a derived one. Run the reaction
at different starting concentrations, change one at a time, and the ratio
of the rates gives you the order for that reactant directly. Then the
overall order is the sum, the units of $k$ check the answer, and the
mismatch between the order and the stoichiometric coefficients is your best
clue to the mechanism.
