---
title: "Finding the Order of a Reaction"
level: 5
subject: chemistry
unit: "E"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "The coefficients in the equation cannot tell you the order of a reaction. You have to change the concentrations and measure how the rate responds."
---
How do you find the order of a reaction? You measure it. The order is
the number that says how strongly the rate depends on each
concentration.

Nothing in the balanced equation can tell you what it is, so you have to
run the reaction and time it.

## What is the rate equation?

**The rate equation is an expression, found by
experiment, that gives the rate of a reaction in terms of the concentrations of the substances in it and some constants, normally a rate coefficient and the partial orders of reaction.** A common form is a power
law:

$$
v_0 = k[A]^x[B]^y
$$

**$[A]$ and $[B]$ are the molar concentrations of the species A and B,
usually in moles per liter.** The exponents $x$ and $y$ are the partial
orders of reaction for A and B respectively, and the overall reaction order
is the sum of the exponents. These are often positive integers, but
they may also be zero, fractional, or negative.

**The order of reaction is a number which quantifies the degree to
which the rate of a chemical reaction depends on concentrations of the
reactants.** In other words, the order of reaction is the exponent to
which the concentration of a particular reactant is raised.

**Here is the rule that trips people up, and it is the reason this
topic is worth doing properly.**

**Elementary (single-step) reactions and reaction steps have reaction
orders equal to the stoichiometric coefficients for each reactant.**
However, complex (multi-step) reactions may or may not have reaction
orders equal to their stoichiometric coefficients. **This implies that the
order and the rate equation of a given reaction cannot be reliably deduced
from the stoichiometry and must be determined experimentally.**

**Once the rate equation has been measured, it often helps you
work out the reaction mechanism.** The order is a clue to
how the reaction actually happens at the molecular level.

## How does the initial-rate method find reaction order?

**The standard way to measure the order is to run the reaction several
times with different starting concentrations and compare the initial
rates.** The method is beautifully simple.

**The key move is to design the experiments so that only one
concentration changes at a time.** If you compare two runs where [A]
doubles and [B] stays the same, then the ratio of the rates tells you
directly what power of [A] you are looking at:

$$
\frac{v_2}{v_1} = \left(\frac{[A]_2}{[A]_1}\right)^x
$$

**If the rate doubles when [A] doubles, then $x = 1$.** If it
quadruples, $x = 2$. If it does not change at all, $x = 0$ and the
reaction is independent of that reactant.

## How do you calculate orders from initial-rate data?

Ethyl acetate reacts with hydroxide ions in water, which is the reaction
that turns fats into soap in miniature:

$$
\mathrm{CH_3COOC_2H_5} + \mathrm{OH^-} \rightarrow \mathrm{CH_3COO^-} + \mathrm{C_2H_5OH}
$$

**The initial rates at 25 °C are these.**

| Run | $[\text{ester}]$ / mol dm⁻³ | $[\mathrm{OH^-}]$ / mol dm⁻³ | Rate / mol dm⁻³ s⁻¹ |
|---|---|---|---|
| 1 | 0.010 | 0.010 | $1.1 \times 10^{-5}$ |
| 2 | 0.020 | 0.010 | $2.2 \times 10^{-5}$ |
| 3 | 0.020 | 0.020 | $4.4 \times 10^{-5}$ |

**The first thing to do is pick the pair of runs where only one
concentration differs.** Runs 1 and 2 have the same hydroxide
concentration, so they give you the order in the ester.

**Step one, the order in the ester.** From run 1 to run 2, the ester
concentration doubles and the rate doubles:

$$
\frac{v_2}{v_1} = \frac{2.2 \times 10^{-5}}{1.1 \times 10^{-5}} = 2 = \left(\frac{0.020}{0.010}\right)^x = 2^x
$$

**$2 = 2^x$, which means $x = 1$.** The reaction is first order in the
ester.

**Step two, the order in hydroxide.** From run 2 to run 3, the hydroxide
concentration doubles and the rate doubles:

$$
\frac{v_3}{v_2} = \frac{4.4 \times 10^{-5}}{2.2 \times 10^{-5}} = 2 = \left(\frac{0.020}{0.010}\right)^y = 2^y
$$

**$y = 1$ as well.** The reaction is first order in hydroxide.

**Step three, the overall order.** One plus one, so the reaction is second
order overall.

**Step four, the rate constant.** Use any of the three runs. Run 3 gives:

$$
k = \frac{v}{[\text{ester}][\mathrm{OH^-}]} = \frac{4.4 \times 10^{-5}}{(0.020)(0.020)} = 0.11\ \text{dm}^3\ \text{mol}^{-1}\ \text{s}^{-1}
$$

**The units of $k$ are a useful check, because they follow from the
overall order.** For a first-order reaction the units of $k$ are
$\text{s}^{-1}$, for a second-order reaction they are $\text{dm}^3\,
\text{mol}^{-1}\ \text{s}^{-1}$, and the general rule is that the units of
$k$ are the units of rate divided by the units of concentration raised to
the order.

**You can check the constant against the other runs.** Run 1 gives
$k = 1.1 \times 10^{-5}/(0.010 \times 0.010) = 0.11$, and run 2 gives
the same. **A $k$ that comes out the same from every run is the proof
that the orders you found are the right ones.**

**The orders match the coefficients here, and that still does not prove
the reaction happens in one step.** Other experiments show that it takes
two: the hydroxide ion adds to the ester first, slowly, and the alcohol
breaks away afterward. A rate equation tells you about the steps up to
and including the slow one, and nothing about what comes later.

## When do the orders differ from the coefficients?

Take the decomposition of hydrogen peroxide in solution:

$$
2\mathrm{H_2O_2} \rightarrow 2\mathrm{H_2O} + \mathrm{O_2}
$$

**The measured rate equation is $v = k[\mathrm{H_2O_2}]$, first order in hydrogen
peroxide.** The coefficient in the equation is 2, and the order is 1.
**That mismatch is the chemical clue: the reaction cannot be a single
step, because a single step involving two molecules colliding would be
second order.**

**Zero order is possible too, and it is worth knowing what it looks
like.** A reaction that is zero order in a reactant has a rate that does
not depend on its concentration at all. The reaction of iodine with
acetone in acid is the classic case: double the iodine and the rate does
not change, because the iodine joins in only after the slow step.
Reactions on a crowded surface can be zero order as well, because the
rate is set by the space on the surface.

**Fractional orders occur too, usually when a reaction runs as a
chain.** At the start of the reaction between hydrogen and bromine, the
rate is first order in hydrogen and half order in bromine.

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
you about the order of the reaction?** It is first order, because
inverse seconds are the units of a first-order rate constant.

## What to take away

The rate equation is a measured thing, not a derived one. Run the reaction
at different starting concentrations, change one at a time, and the ratio
of the rates gives you the order for that reactant directly. Then the
overall order is the sum, the units of $k$ check the answer, and the
mismatch between the order and the stoichiometric coefficients is your best
clue to the mechanism.
