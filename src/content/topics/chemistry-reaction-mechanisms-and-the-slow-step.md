---
title: "Reaction Mechanisms and the Slow Step"
level: 5
subject: chemistry
unit: "E"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "The equation tells you what goes in and what comes out. The rate law tells you what happens in between, because only the slowest step has a say."
---
Does a galloping horse ever have all four feet in the air? In the 1870s, people made bets on it. Nobody could see it, since it goes too fast for the eye. In 1878, Eadweard Muybridge set up a row of cameras along a racetrack in California, with threads across the path. The horse ran through them and took its own pictures. And there it was: for a moment, it flies. Chemists have the same problem. They see the start and the finish, and in between there's a blur. They don't have cameras along the track. They have something else, and it's surprisingly good.

## The equation isn't the story

$$
\mathrm{2\,N_2O_5 \rightarrow 4\,NO_2 + O_2}
$$

Do two molecules of $\mathrm{N_2O_5}$ meet and fall into five pieces at once? That's very unlikely. Most reactions go in several **elementary steps**, one after another, and in each of them only one or two particles take part. All the steps together are the **mechanism**.

The number of particles in an elementary step is its **molecularity**: 1, 2 and, very rarely, 3. Three at the same spot at the same time hardly ever happens.

**For an elementary step, and only for that**, you can read the rate law from the equation:

Something that's made in one step and used up in another is an **intermediate**. It doesn't appear in the overall equation, and often nobody has ever put it in a bottle.

## The slowest one decides

If you wash dishes and your brother dries them, and he's twice as slow as you, then the kitchen is done when **he** is. You can hurry as much as you like. The slowest step is called the **rate-determining step**.

**Example 1.** $\mathrm{NO_2 + CO \rightarrow NO + CO_2}$. You'd guess $v = k[\mathrm{NO_2}][\mathrm{CO}]$. The experiment (below 500 K) says $v = k[\mathrm{NO_2}]^2$. Carbon monoxide doesn't matter at all. How can that be?

- Step 1, slow: $\mathrm{NO_2 + NO_2 \rightarrow NO_3 + NO}$
- Step 2, fast: $\mathrm{NO_3 + CO \rightarrow NO_2 + CO_2}$

Add them, and cancel the $\mathrm{NO_3}$ and one $\mathrm{NO_2}$: the overall equation comes out. The slow step has two $\mathrm{NO_2}$ in it, and so has the rate law. $\mathrm{CO}$ only comes when the hard work is done.

![An energy diagram with two humps. The first is much higher and is marked as the slow step, and in the valley between them lies the intermediate.](/figures/slow-step.svg)

In a diagram of the energy, each step is a hump, and the intermediate is a valley between them. The top of a hump is a **transition state**. It exists for a ten-trillionth of a second. The step with the highest barrier is usually the slow one.

## If a fast step comes first

**Example 2.** $\mathrm{2\,NO + O_2 \rightarrow 2\,NO_2}$, with $v = k[\mathrm{NO}]^2[\mathrm{O_2}]$. Third order. Three molecules at once? No. This is the mechanism:
- Step 1, fast and in both directions: $\mathrm{2\,NO \rightleftharpoons N_2O_2}$
- Step 2, slow: $\mathrm{N_2O_2 + O_2 \rightarrow 2\,NO_2}$

The slow step gives $v = k_2[\mathrm{N_2O_2}][\mathrm{O_2}]$. But the intermediate can't stay in a rate law, since nobody can measure it. The first step is in balance: $K_1 = \frac{[\mathrm{N_2O_2}]}{[\mathrm{NO}]^2}$. Put it in:

$$
v = k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]
$$

It fits. And it explains something very odd as well: this reaction gets **slower** when you heat it. The first step gives off heat, so $K_1$ drops when it's warmer, and there's less $\mathrm{N_2O_2}$.

![A crowded waiting room with a door that swings both ways, where pairs form and split again, and behind it a narrow second door through which only a few pairs pass.](/figures/pre-equilibrium.svg)

## Three tests for a mechanism

1. Do the steps add up to the overall equation?
2. Is each step reasonable, with one or two particles?
3. Does it give the rate law that was measured?

If one answer is no, it's wrong. If all three are yes, it's **possible**, and no more. Two different mechanisms can have the same rate law. You can prove that a mechanism is wrong, and never that it's right. But if somebody sees the intermediate with a fast laser, that's a strong argument.

## Where do catalysts come in?

A catalyst opens another path with lower humps. It's used in one step and given back in a later one.

**Example 3.** Chlorine atoms and ozone, high up in the air:

$$
\mathrm{Cl + O_3 \rightarrow ClO + O_2} \qquad\qquad \mathrm{ClO + O \rightarrow Cl + O_2}
$$

Sum: $\mathrm{O_3 + O \rightarrow 2\,O_2}$. Chlorine comes back, so it's the **catalyst**. $\mathrm{ClO}$ is made first and then used, so it's the **intermediate**. That's how you tell the two apart: what goes in first and comes out later is a catalyst, and what comes out first and goes in later is an intermediate. A single chlorine atom destroys about 100,000 ozone molecules before something catches it.

## Your turn

**When can you read the rate law from a chemical equation?** Only if it's an elementary step.

**What's an intermediate?** A substance that's made in one step and used up in a later one, so it isn't in the overall equation.

**Which step decides how fast a reaction is?** The slowest one.

**How do you tell a catalyst from an intermediate in a mechanism?** The catalyst is used first and given back later. The intermediate is made first and used up later.

**A mechanism gives the right rate law. Is it proved?** No. Others could give the same one. It's only possible.

## What to take away

Most reactions go in elementary steps with one or two particles each. The rate law follows from the slowest step. If a fast equilibrium comes before it, replace the intermediate with the help of its equilibrium constant. A mechanism must add up to the equation, be reasonable and give the measured rate law. It can be disproved, and never proved for certain.
