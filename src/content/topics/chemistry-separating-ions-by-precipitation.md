---
title: "Separating Ions by Precipitation"
level: 5
subject: chemistry
unit: "F"
order: 10
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Four metals are dissolved in one glass, and all of them are invisible. Add the right reagent in the right order, and they come out one after another."
---
In 1841, a student in Bonn named Remigius Fresenius got annoyed. To find out what was in an unknown solution, chemists tried this and that, and often they found what they were hoping to find. So he wrote down his own recipe: first add this, and filter; then add that, and filter; and so on, always in the same order, until no metal could hide anymore. He was 22. His little book went through seventeen editions and was translated into Chinese. For more than a hundred years, every student of chemistry in the world went through his list, one test tube after another.

## The idea

You have two ions that both form a solid with the same partner. If the two solids are very different in solubility, the less soluble one falls **first**. You add the partner slowly. At some point, the second one begins. If by then hardly anything is left of the first, they're separated.

![A beaker to which a reagent is added drop by drop. First a yellow solid falls, and only much later a white one. A scale below shows the concentration of silver at which each begins.](/figures/falling-first.svg)

**Example 1.** A solution has 0.10 M $\mathrm{I^{-}}$ and 0.10 M $\mathrm{Cl^{-}}$. You add $\mathrm{Ag^{+}}$. ($K_s$: $\mathrm{AgI}$ $8.5 \times 10^{-17}$, $\mathrm{AgCl}$ $1.8 \times 10^{-10}$)
- $\mathrm{AgI}$ begins at $[\mathrm{Ag^{+}}] = \frac{8.5 \times 10^{-17}}{0.10} = 8.5 \times 10^{-16}$ M.
- $\mathrm{AgCl}$ begins at $\frac{1.8 \times 10^{-10}}{0.10} = 1.8 \times 10^{-9}$ M.
- How much iodide is left at that moment? $\frac{8.5 \times 10^{-17}}{1.8 \times 10^{-9}} = 4.7 \times 10^{-8}$ M.

Of two million iodide ions, one is left. Stop here, filter, and you have them apart.

A separation is called complete if less than a thousandth is left. Quantitative work asks for $10^{-5}$ or $10^{-6}$ M.

**Be careful with other formulas.** You can't just compare the $K_s$ if the salts have different numbers of ions. Calculate the concentration at which each one begins. That always works.

## The pH as a tap

With hydroxides, you don't need to measure out any drops. You set the pH.

**Example 2.** 0.010 M $\mathrm{Fe^{3+}}$ and 0.10 M $\mathrm{Mg^{2+}}$. ($K_s$: $\mathrm{Fe(OH)_3}$ $2.8 \times 10^{-39}$, $\mathrm{Mg(OH)_2}$ $5.6 \times 10^{-12}$)
- Iron begins: $[\mathrm{OH^{-}}] = \sqrt[3]{\frac{2.8 \times 10^{-39}}{0.010}} = 6.5 \times 10^{-13}$, pH 1.8.
- Iron is down to $10^{-5}$ M: $\sqrt[3]{2.8 \times 10^{-34}} = 6.5 \times 10^{-12}$, pH 2.8.
- Magnesium begins: $\sqrt{5.6 \times 10^{-11}} = 7.5 \times 10^{-6}$, pH 8.9.

Anywhere between pH 3 and 8.5, iron is a brown jelly, and magnesium is still swimming. That's how iron is taken out of drinking water, and why a brook that comes from an old mine turns orange where it meets cleaner water.

![A pH scale from 0 to 14 with colored bars that show where iron, aluminum, copper, zinc and magnesium fall as hydroxides.](/figures/ph-ladder.svg)

## A plan for an unknown

Fresenius's path, with reagents that are harmless enough for a school:

| Step | Add | What falls | What stays |
|---|---|---|---|
| 1 | dilute $\mathrm{HCl}$ | $\mathrm{AgCl}$, $\mathrm{PbCl_2}$ | all the others |
| 2 | dilute $\mathrm{H_2SO_4}$ | $\mathrm{BaSO_4}$, $\mathrm{SrSO_4}$ | the others, $\mathrm{Ca^{2+}}$ partly |
| 3 | $\mathrm{NH_3}$, pH 9 | $\mathrm{Fe(OH)_3}$, $\mathrm{Al(OH)_3}$ | $\mathrm{Zn^{2+}}$, $\mathrm{Cu^{2+}}$, $\mathrm{Mg^{2+}}$, $\mathrm{Ca^{2+}}$ |
| 4 | $\mathrm{Na_2CO_3}$ | $\mathrm{CaCO_3}$ | |

The **order** is everything. If you begin with carbonate, they all come down together.

## Getting a solid back into solution

In a group with several, you have to separate further. There are three tricks.

**Heat.** $\mathrm{PbCl_2}$ dissolves in hot water, and $\mathrm{AgCl}$ doesn't.

**An acid.** It takes away carbonate or hydroxide, so the solid dissolves.

**A complex.** Ammonia grabs the silver ion: $\mathrm{Ag^{+} + 2\,NH_3 \rightleftharpoons [Ag(NH_3)_2]^{+}}$, $K_f = 1.7 \times 10^7$.

**Example 3.** How much $\mathrm{AgCl}$ dissolves in 1.0 M ammonia? Add the two equations and **multiply** the constants:

$$
\mathrm{AgCl(s) + 2\,NH_3 \rightleftharpoons [Ag(NH_3)_2]^{+} + Cl^{-}} \qquad K = 1.8 \times 10^{-10} \times 1.7 \times 10^7 = 3.1 \times 10^{-3}
$$

$$
\frac{x^2}{(1.0 - 2x)^2} = 3.1 \times 10^{-3} \quad\Rightarrow\quad \frac{x}{1.0 - 2x} = 0.055 \quad\Rightarrow\quad x = 0.050 \text{ M}
$$

In pure water, it's $1.3 \times 10^{-5}$. The ammonia makes it nearly 4,000 times more soluble. $\mathrm{AgI}$ stays as it is, because its $K_s$ is two million times smaller. So you can tell the two apart, even if you can't trust your eyes with the yellow.

## Your turn

**Which of two salts with the same type of formula falls first if both ions have the same concentration?** The one with the smaller $K_s$.

**When are two ions well separated?** If almost nothing of the first is left in solution when the second begins to fall.

**Why can iron(III) and magnesium be separated with the pH?** Iron's hydroxide already falls at pH 2, and magnesium's only at about 9.

**Why does $\mathrm{AgCl}$ dissolve in ammonia?** Ammonia ties up the silver ions in a complex, so more of the solid has to dissolve.

**Why is the order of the reagents so important?** Some reagents bring down many ions at once. So you start with those that catch only a few.

## What to take away

If two ions form solids with the same partner, calculate at what concentration each begins. The less soluble one falls first, and what's left of it when the second starts tells you how good the separation is. With hydroxides, the pH does the work. Acids, heat or complexes bring a solid back. For a mixture of many ions, use a fixed order.
