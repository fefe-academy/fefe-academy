---
title: "Hess's Law"
level: 4
subject: chemistry
unit: "D"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "You can't measure it directly? Go around. Add up reactions as if they were equations in algebra and find the heat of one that nobody could light."
---
How much heat does carbon give off when it burns to carbon **monoxide**? It is easy to ask and impossible to measure. If you put in little oxygen, you always get a mixture, with some dioxide. In 1840 Germain Hess, a Swiss chemist who worked in Saint Petersburg, saw that there was no need to. The total heat is the same whether you take one step or ten. So he went around the other way.

## What does Hess's law say?

The enthalpy change of a reaction depends only on the reactants and the products, and **not on the steps** between them. If a reaction is the sum of others, its $\Delta H$ is the sum of theirs.

$$
\Delta H = \sum n_i\,\Delta H_i
$$

It follows from enthalpy being a state function. If it weren't true, you could go by one road and come back by another and end up with free energy. Nobody has managed it.

**Example 1. Hess's own problem.**

1. $\mathrm{C(s) + O_2(g) \rightarrow CO_2(g)}$, $\Delta H_1 = -393.5$ kJ
2. $\mathrm{CO(g) + \tfrac{1}{2}\,O_2(g) \rightarrow CO_2(g)}$, $\Delta H_2 = -283.0$ kJ

Wanted: $\mathrm{C(s) + \tfrac{1}{2}\,O_2(g) \rightarrow CO(g)}$. Write 1 as it is and turn 2 around: $\mathrm{CO_2 \rightarrow CO + \tfrac{1}{2}\,O_2}$, $+283.0$. Add: $\mathrm{CO_2}$ crosses out, and half an $\mathrm{O_2}$ is left. $\Delta H = -393.5 + 283.0 = -110.5$ kJ.

![A triangle with carbon and oxygen, carbon monoxide and carbon dioxide at its corners. The direct arrow and the two in a row have the same total.](/figures/hess-triangle.svg)

## How do you do it without getting lost?

1. Write the **target** reaction, balanced.
2. Look for a substance in it that appears in **only one** of the data equations. Put that equation the right way around, with the right number.
3. Do the same with the rest. Leave for the end those that appear in several (often $\mathrm{O_2}$ and $\mathrm{H_2O}$).
4. **Add and cross out.** You must get exactly the target. It's your check.
5. Add the $\Delta H$ with the same numbers and signs.

**Example 2.** Find $\Delta H$ for $\mathrm{3\,C(s) + 4\,H_2(g) \rightarrow C_3H_8(g)}$.

1. $\mathrm{C + O_2 \rightarrow CO_2}$, −393.5
2. $\mathrm{H_2 + \tfrac{1}{2}\,O_2 \rightarrow H_2O(l)}$, −285.8
3. $\mathrm{C_3H_8 + 5\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O(l)}$, −2,220

C only in 1, times **3**. $\mathrm{H_2}$ only in 2, times **4**. $\mathrm{C_3H_8}$ only in 3, on the other side, times **−1**.

Oxygen: $3 + 2 - 5 = 0$. ✓ $\Delta H = 3(-393.5) + 4(-285.8) + 2{,}220 = -103.7$ kJ.

**Example 3. Something harder.** Find $\Delta H$ for $\mathrm{N_2H_4(l) + 2\,H_2O_2(l) \rightarrow N_2(g) + 4\,H_2O(l)}$, a rocket fuel.

1. $\mathrm{N_2H_4(l) + O_2 \rightarrow N_2 + 2\,H_2O(l)}$, −622
2. $\mathrm{H_2 + \tfrac{1}{2}\,O_2 \rightarrow H_2O(l)}$, −285.8
3. $\mathrm{H_2 + O_2 \rightarrow H_2O_2(l)}$, −187.8

$\mathrm{N_2H_4}$: 1 as it is. $\mathrm{H_2O_2}$: 3 turned around, times 2. $\mathrm{H_2}$ has to go: 2 times 2. Check water: $2 + 2 = 4$ ✓. Oxygen: $1 + 1 - 2 = 0$ ✓. $\Delta H = -622 + 2(187.8) + 2(-285.8) = -818$ kJ.

**Example 4. With unknowns.** If you can't see it, do it by algebra. Multiply the equations by $x$, $y$ and $z$ and demand that each substance come out right. It gives you a system of linear equations, and you know how to solve those.

## A lattice energy that nobody can measure

How much energy does it take to pull a crystal of salt apart into separate ions? No instrument measures that. The **Born–Haber** cycle does it with Hess's law. Forming $\mathrm{NaCl}$ from its elements is the same as:

| Step | kJ/mol |
| --- | --- |
| $\mathrm{Na(s) \rightarrow Na(g)}$ | +107 |
| $\mathrm{\tfrac{1}{2}\,Cl_2(g) \rightarrow Cl(g)}$ | +121 |
| $\mathrm{Na(g) \rightarrow Na^{+}(g) + e^{-}}$ | +496 |
| $\mathrm{Cl(g) + e^{-} \rightarrow Cl^{-}(g)}$ | −349 |
| $\mathrm{Na^{+}(g) + Cl^{-}(g) \rightarrow NaCl(s)}$ | $U_L$ |
| **total** = $\Delta H_f^\circ$ | −411 |

$$
\Delta H_f^\circ = \Delta H_{\text{sub}} + \tfrac{1}{2}D + E_i + E_{\text{ea}} + U_L
$$

$U_L = -411 - 107 - 121 - 496 + 349 = -786$ kJ/mol.

Here you see at last why salt forms. Making the ions costs energy ($+147$). What pays for everything is the crystal.

![A ladder of levels: from solid sodium and chlorine gas it climbs with sublimation, dissociation and ionization, comes down with the electron affinity and then far down to the crystal with the lattice energy.](/figures/born-haber.svg)

## Your turn

**What does Hess's law say?** The enthalpy change is the same whether a reaction takes place in one step or in several.

**Why is Hess's law true?** Enthalpy is a state function, so only the initial and final states matter.

**How do you choose what to multiply each equation by?** Look for a substance that appears in only one of them, and give it the side and the coefficient it has in the target.

**How do you know that you have combined the equations well?** When you add them and cross out what is on both sides, you get exactly the target equation.

**What is the Born–Haber cycle used for?** To calculate the lattice energy of an ionic crystal, which can't be measured directly.

## What to take away

Reactions can be added, turned around and multiplied like algebraic equations, and their $\Delta H$ goes along. Start with the substances that appear in a single equation, leave oxygen and water for the end, and check that the sum is exactly the target. That is how you find the heat of reactions that can't be measured, and, with the Born–Haber cycle, the energy that holds an ionic crystal together.
