---
title: "Entropy and the Second Law"
level: 5
subject: chemistry
unit: "D"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "An egg breaks and never puts itself back together. The energy would allow it. What forbids it is something else, and you can calculate it."
---
Drop a little ink into a glass of water and wait. It spreads out until everything is pale blue. Now wait for it to gather into a drop again. You can wait for the age of the universe. No law of energy forbids it: every collision could happen backward. And yet it won't. Of all the ways in which the particles of ink can be placed, almost none is a drop.

## Why isn't energy enough?

It was thought that things happen by themselves if they give off heat. And they often do. But ice melts at 20 °C, and it **takes in** heat. $\mathrm{NH_4NO_3}$ dissolves and freezes your ankle. And a gas spreads through a vacuum with $\Delta U = 0$. There must be something else.

That something is **entropy**, $S$. It measures in how many ways the particles and their energy can be arranged without your noticing the difference. Boltzmann had it carved on his tomb:

$$
S = k\ln W
$$

**Example 1.** Four molecules in a box with two halves. All on the left: **1** way. Two and two: $\binom{4}{2} = 6$. With 100 molecules, the chance of finding them all on the left is $2^{-100}$, about $10^{-30}$. With a mole, forget it.

![A box with two halves and four balls. All the arrangements are drawn: one with all four on the left, four with three, six with two on each side and so on.](/figures/entropy-box.svg)

## What does the second law say?

In every spontaneous process, the entropy of the **universe** grows.

$$
\Delta S_{\text{universe}} = \Delta S_{\text{system}} + \Delta S_{\text{surroundings}} > 0
$$

The system can become **more ordered**, if its surroundings become more disordered still. You put your room in order, and meanwhile you burn sugar and heat the air. A seed builds a tree. Nobody is breaking any law.

**How much do the surroundings gain?** The heat they receive, divided by their temperature.

$$
\Delta S_{\text{surr}} = -\frac{\Delta H}{T}
$$

The same heat matters more in the cold. A shout in a library is noticed, and in a stadium it isn't.

## Will entropy rise or fall?

- **Solid < liquid ≪ gas.** The gas rules over everything.
- More moles of **gas** in the products: it rises.
- Dissolving a solid usually raises it. Dissolving a gas lowers it.
- Higher temperature, higher entropy. Larger molecules, higher too.

**Example 2. Sign of $\Delta S$.** $\mathrm{CaCO_3(s) \rightarrow CaO(s) + CO_2(g)}$: $+$. $\mathrm{N_2(g) + 3\,H_2(g) \rightarrow 2\,NH_3(g)}$: 4 gases give 2, $-$. $\mathrm{Ag^{+}(aq) + Cl^{-}(aq) \rightarrow AgCl(s)}$: $-$. $\mathrm{H_2(g) + I_2(g) \rightarrow 2\,HI(g)}$: about 0.

## How is it calculated?

The **third law** says that a perfect crystal at 0 K has $S = 0$: a single arrangement. So here there are **absolute** values, and elements don't have zero.

$$
\Delta S^\circ = \sum nS^\circ(\text{products}) - \sum nS^\circ(\text{reactants})
$$

| $S^\circ$ J/(mol·K) | | | |
| --- | --- | --- | --- |
| $\mathrm{H_2(g)}$ 130.7 | $\mathrm{N_2(g)}$ 191.6 | $\mathrm{O_2(g)}$ 205.2 | $\mathrm{CO_2(g)}$ 213.8 |
| $\mathrm{H_2O(l)}$ 70.0 | $\mathrm{H_2O(g)}$ 188.8 | $\mathrm{NH_3(g)}$ 192.8 | $\mathrm{C(graphite)}$ 5.7 |
| $\mathrm{CaCO_3(s)}$ 92.9 | $\mathrm{CaO(s)}$ 38.1 | $\mathrm{CH_4(g)}$ 186.3 | diamond 2.4 |

**Example 3.** Ammonia: $2(192.8) - 191.6 - 3(130.7) = -198.1$ J/K. Negative, as we said. Does it happen? $\Delta H = -92.2$ kJ. At 298 K the surroundings gain $\frac{92{,}200}{298} = 309$ J/K. Universe: $+111$. It happens.

At 500 K: $\frac{92{,}200}{500} - 198 = -14$. No longer. Here is the great problem of the ammonia industry.

**Example 4. Melting.** At its melting point ice and water are in equilibrium, $\Delta S_{\text{univ}} = 0$, so

$$
\Delta S = \frac{\Delta H}{T}
$$

$\frac{6{,}010}{273} = 22$ J/(mol·K). Boiling: $\frac{40{,}700}{373} = 109$. Five times more: becoming a gas is what really sets the particles free.

### Does it give time a direction?

It seems so. If you see a film in which the pieces of a cup jump up to the table and join together, you know that it is being run backward. No other law of physics would tell you. It is said that the entropy of the universe is always growing, and that is why we remember yesterday and not tomorrow.

## Your turn

**What does entropy measure?** In how many ways the particles and their energy can be arranged while the whole looks the same.

**What does the second law of thermodynamics say?** In every spontaneous process the entropy of the universe, system plus surroundings, increases.

**How can water freeze by itself if ice is more ordered?** It gives heat to the surroundings, whose entropy grows more than that of the water falls, if it is cold enough.

**What is the sign of ΔS when a reaction produces gas from solids?** Positive, because the particles of a gas can be arranged in vastly more ways.

**Why isn't the standard entropy of an element zero?** Zero belongs to a perfect crystal at absolute zero, and at 25 degrees every substance has some disorder.

## What to take away

Things happen by themselves if the entropy of the universe grows, and entropy counts the ways of arranging particles and energy. It rises from solid to liquid and, above all, to gas, so look at the moles of gas. That of the surroundings changes by $-\frac{\Delta H}{T}$. With standard entropies, products minus reactants, in joules. A system can become more ordered as long as its surroundings pay for it.
