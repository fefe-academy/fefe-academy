---
title: "Entropy and Gibbs Energy: A First Look"
level: 4
subject: chemistry
unit: "D"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Why do some things happen by themselves and others never? It isn't only about energy. Nature also counts in how many ways something can be arranged."
---
Buy a box of five hundred building blocks, neatly sorted by color in ten little bags. Give it to a child. A week later, there's one colorful heap. You can shake the box as long as you like, and the colors will never sort themselves again. Nobody has used any force, and no law of energy stands in the way. And still you'd never believe a film in which it happens. There's only one way to be sorted, and there are more ways to be mixed than there are atoms in the universe.

## Downhill isn't enough

For a long time, chemists thought that reactions happen if they give off heat. Most of them do. But ice melts on the table, and that takes in heat. Salt dissolves, and the glass gets cold. A puddle dries up. All of that goes **uphill** in energy, and it happens all by itself.

There's a second thing that counts. It's called **entropy**, $S$, and it measures in how many ways the particles and their energy can be spread out. Many ways: high entropy. Few ways: low entropy. By pure chance, things move from few ways to many.

![A box with a wall in the middle and gas only on the left. When the wall is gone, the gas fills both halves. Below it are the number of arrangements for each case.](/figures/two-ways.svg)

**Example 1.** Put 4 molecules in a box with two halves. Each can be left or right: $2^4 = 16$ arrangements. Only 1 has all of them on the left. With 100 molecules, it's 1 in $10^{30}$. And in a real room there are $10^{27}$ of them. So don't be afraid that the air might suddenly move to the other half of your bedroom. It isn't forbidden. It just won't happen.

## Up or down? Just look

You can often tell the sign of $\Delta S$ from the equation:

- solid → liquid → gas: entropy goes **up**, and for a gas it goes up a lot
- more molecules of **gas** at the end than at the start: up. Fewer: down.
- something dissolves: usually up
- heating: up

| | $\Delta S$ | Why |
|---|---|---|
| $\mathrm{H_2O(l) \rightarrow H_2O(g)}$ | $+$ | a gas forms |
| $\mathrm{CaCO_3(s) \rightarrow CaO(s) + CO_2(g)}$ | $+$ | from no gas to one |
| $\mathrm{N_2(g) + 3\,H_2(g) \rightarrow 2\,NH_3(g)}$ | $-$ | from 4 gas molecules to 2 |
| $\mathrm{2\,H_2(g) + O_2(g) \rightarrow 2\,H_2O(l)}$ | $-$ | the gas disappears |

With tables of $S^\circ$, you can calculate it: products minus reactants, each times its coefficient. Unlike enthalpy, $S^\circ$ of an element isn't zero.

**Example 2.** For ammonia: $S^\circ$ is 192.8 for $\mathrm{NH_3}$, 191.6 for $\mathrm{N_2}$ and 130.7 for $\mathrm{H_2}$, in J/(mol·K). $\Delta S^\circ = 2 \times 192.8 - 191.6 - 3 \times 130.7 = -198$ J/K. Negative, as expected.

## The judge: Gibbs energy

So there are two wishes: give off heat, and spread out. Often they go against each other. Josiah Willard Gibbs put them on one scale:

- $\Delta G < 0$: it's **spontaneous**. It can go by itself.
- $\Delta G > 0$: it isn't. The reverse is.
- $\Delta G = 0$: balance.

Watch the units. $\Delta H$ comes in **kilojoules** and $\Delta S$ in **joules**. Divide by 1,000 before you subtract. It's the most common mistake on this page.

The temperature decides how much the entropy counts:

| $\Delta H$ | $\Delta S$ | Spontaneous? |
|---|---|---|
| $-$ | $+$ | always |
| $+$ | $-$ | never |
| $-$ | $-$ | only when it's cold |
| $+$ | $+$ | only when it's hot |

![Four graphs of the Gibbs energy against the temperature for the four combinations of signs. In two of them the line crosses zero.](/figures/gibbs-four.svg)

**Example 3: ice.** $\Delta H = +6.01$ kJ/mol and $\Delta S = +22.0$ J/(mol·K).
- At −10 °C: $6.01 - 263 \times 0.0220 = +0.22$. It doesn't melt.
- At +10 °C: $6.01 - 283 \times 0.0220 = -0.22$. It melts.
- Where's the change? $T = \frac{\Delta H}{\Delta S} = \frac{6{,}010}{22.0} = 273$ K. That's 0 °C. You've just calculated the melting point of ice from two numbers.

**Example 4: burning lime.** $\Delta H = +178$ kJ and $\Delta S = +161$ J/K. At 25 °C: $178 - 298 \times 0.161 = +130$ kJ. So mountains of limestone last. At $\frac{178{,}000}{161} = 1{,}106$ K, about 830 °C, it turns around. That's how hot a lime kiln must be, and nobody has to try it out.

## Spontaneous isn't fast

Diamond turns into graphite by itself: $\Delta G = -2.9$ kJ. Your grandmother's ring hasn't noticed. Paper and oxygen could burn at room temperature, and the library still stands. $\Delta G$ tells you whether something **may** happen. Whether it does so today or in a billion years is a question of speed, and that's another story.

## Your turn

**What does entropy measure?** In how many ways the particles and their energy can be arranged.

**What happens to the entropy when a gas forms from a solid?** It rises strongly.

**What does $\Delta G < 0$ mean?** The reaction can go by itself at this temperature and pressure.

**A reaction takes in heat and its entropy falls. When is it spontaneous?** Never. $\Delta G$ is positive at every temperature.

**A reaction has $\Delta G = -300$ kJ, and nothing happens. Is that possible?** Yes. It may be far too slow. $\Delta G$ says nothing about the speed.

## What to take away

Entropy measures in how many ways something can be arranged, and it rises most when gases form. Whether a process goes by itself depends on $\Delta G = \Delta H - T\Delta S$, which has to be negative. Heat counts in the cold, and entropy when it's hot. At $T = \frac{\Delta H}{\Delta S}$ it turns around. Spontaneous doesn't mean fast.
