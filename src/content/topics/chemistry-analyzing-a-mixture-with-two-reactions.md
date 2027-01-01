---
title: "Analyzing a Mixture with Two Reactions"
level: 4
subject: chemistry
unit: "C"
order: 9
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Two substances are mixed, and you can't separate them. But they react differently, and two measurements give you two equations. That's all you need."
---
A farmer looks over the fence and sees rabbits and hens. There are 35 heads and 94 legs. How many of each are there? The puzzle is in a Chinese book that's about 1,600 years old, and you've probably solved something like it. Nobody went into the yard to sort the animals or to chase a single one of them. Two countings were enough, because a rabbit and a hen have the same number of heads and a different number of legs. Chemists do that every day, only with moles in place of heads, and with bubbles or drops in place of legs.

## Two unknowns, two equations

Call the moles of the two substances $x$ and $y$.

- **First equation:** usually the total mass. $M_1x + M_2y = m$
- **Second equation:** whatever you measured. A volume of gas, a mass of precipitate, a loss in weight, an amount of acid.

The numbers $a$ and $b$ come from the balanced equations, **one for each** substance. Never write a single equation with both in it. Each reacts as if the other weren't there, and you add up the results only at the end.

**Example 1: the hens first.** $x + y = 35$ and $4x + 2y = 94$. $x = 12$ rabbits and 23 hens.

## One worked slowly

**Example 2.** 1.00 g of an alloy of magnesium and aluminum reacts completely with acid. 1.20 L of hydrogen come off at 25 °C and 1.00 atm. What's its composition?

*The equations.*

$$
\mathrm{Mg + 2\,H^{+} \rightarrow Mg^{2+} + H_2} \qquad \mathrm{2\,Al + 6\,H^{+} \rightarrow 2\,Al^{3+} + 3\,H_2}
$$

One mole of Mg gives 1 mole of $\mathrm{H_2}$, and one of Al gives **1.5**.

*The gas.* $n = \frac{1.20}{0.082 \times 298} = 0.0491$ mol.

*The system.*

$$
24.3x + 27.0y = 1.00
$$

$$
x + 1.5y = 0.0491
$$

*Solve it.* From the second, $x = 0.0491 - 1.5y$. Put it in: $1.193 - 36.45y + 27.0y = 1.00$, so $y = 0.0204$ mol, $x = 0.0185$ mol.

*The answer.* Al: $0.0204 \times 27.0 = 0.55$ g, 55%. Mg: 0.45 g, 45%.

*Check.* $0.0185 + 1.5 \times 0.0204 = 0.0491$. Right.

![A heap of two colors of dots is split into two arrows. Each color reacts in its own way, and both gases end up in the same measuring cylinder.](/figures/mixture-two-paths.svg)

## Is it possible at all? Look at the limits

Before you calculate, ask what **pure** substances would give. 1.00 g of pure Mg: $\frac{1.00}{24.3} = 0.0412$ mol. 1.00 g of pure Al: $\frac{1.5}{27.0} = 0.0556$ mol. Your 0.0491 lies between. If it didn't, there'd be a mistake or a third substance. And it's a bit beyond the middle, so there's a bit more aluminum. You know the answer roughly before you've solved anything, and if the system then gives you 15%, you'll notice that something went wrong.

![A straight line from the amount of gas for pure magnesium to that for pure aluminum. The measured value is marked between them and leads to 55 percent.](/figures/mixture-line.svg)

## Other second equations

**Loss of mass.** Only one of them splits when you heat it. Then you don't even need a system.

**Example 3.** 5.00 g of a mixture of $\mathrm{CaCO_3}$ and $\mathrm{CaO}$ lose 1.54 g when they're heated strongly. What's lost is $\mathrm{CO_2}$: $\frac{1.54}{44} = 0.0350$ mol, so $0.0350 \times 100.1 = 3.50$ g of $\mathrm{CaCO_3}$, 70%.

**The same precipitate from both.**

**Example 4.** 2.00 g of a mixture of $\mathrm{NaCl}$ and $\mathrm{KCl}$ give 4.50 g of $\mathrm{AgCl}$. Both give one for one, so $a = b = 1$.

$$
58.5x + 74.6y = 2.00 \qquad x + y = \frac{4.50}{143.3} = 0.0314
$$

$y = \frac{2.00 - 58.5 \times 0.0314}{16.1} = 0.0101$ mol, 0.75 g of $\mathrm{KCl}$, 38%.

Look at the limits here: pure $\mathrm{NaCl}$ would give 4.90 g and pure $\mathrm{KCl}$ 3.84 g. They're close together, so a small error in the weighing makes a large one in the result. A 1% error in the 4.50 g changes the 38% to 34 or 42. A good chemist chooses a reaction in which the two are as different as possible. Best of all is one where only one of them takes part.

## Your turn

**How many measurements do you need for a mixture of two substances?** Two, for example the total mass and the amount of gas.

**Why do you write two separate reactions?** Each substance reacts in its own proportion, no matter how much there is of the other.

**What do you check before you solve the system?** What the two pure substances would give. The measured value must lie between them.

**Only one of two substances reacts. Do you need a system of equations?** No. You find that one directly, and the other is the rest.

**What makes a method for analyzing mixtures a good one?** The two substances should give very different amounts, so that small errors don't matter much.

## What to take away

For a mixture of two substances, call the moles $x$ and $y$. The total mass gives one equation, and a measured gas, solid or loss gives the other, with the coefficients from each separate reaction. Check first that the value lies between those of the pure substances. The further apart these are, the better the analysis.
