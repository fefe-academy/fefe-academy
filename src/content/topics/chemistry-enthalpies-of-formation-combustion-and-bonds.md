---
title: "Enthalpies of Formation, Combustion and Bonds"
level: 4
subject: chemistry
unit: "D"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three tables, three methods, and one answer. Learn which one to use, where the signs go and why two of them don't quite agree."
---
You couldn't measure the heat of every reaction there is. There are too many, and some would blow up the lab. But chemists found out that a table of some hundreds of numbers is enough to calculate hundreds of thousands of reactions without lighting a match. It works like a map with the height of each town. To know how much you climb from one to another, nobody has to walk it. You subtract.

## Method 1: enthalpies of formation

The **standard enthalpy of formation**, $\Delta H_f^\circ$, is the heat involved in forming **one mole** of a compound from its **elements** in their usual state at 1 bar.

$$
\mathrm{2\,C(graphite) + 3\,H_2(g) + \tfrac{1}{2}\,O_2(g) \rightarrow C_2H_5OH(l)}
$$

$$
\Delta H_f^\circ = -277.7 \text{ kJ/mol}
$$

For an **element** in its usual state, it is **zero**: $\mathrm{O_2(g)}$, $\mathrm{C(graphite)}$, $\mathrm{Na(s)}$, $\mathrm{Br_2(l)}$. It is the sea level of the map. But $\mathrm{O(g)}$, $\mathrm{O_3}$ and diamond aren't zero.

$$
\Delta H^\circ = \sum n\,\Delta H_f^\circ(\text{products}) - \sum n\,\Delta H_f^\circ(\text{reactants})
$$

| Substance | $\Delta H_f^\circ$ (kJ/mol) | Substance | $\Delta H_f^\circ$ (kJ/mol) |
| --- | --- | --- | --- |
| $\mathrm{H_2O(l)}$ | −285.8 | $\mathrm{C_2H_5OH(l)}$ | −277.7 |
| $\mathrm{H_2O(g)}$ | −241.8 | $\mathrm{C_6H_{12}O_6(s)}$ | −1,273 |
| $\mathrm{CO_2(g)}$ | −393.5 | $\mathrm{NH_3(g)}$ | −46.1 |
| $\mathrm{CO(g)}$ | −110.5 | $\mathrm{NO(g)}$ | +90.3 |
| $\mathrm{CH_4(g)}$ | −74.8 | $\mathrm{C_2H_2(g)}$ | +226.7 |
| $\mathrm{C_3H_8(g)}$ | −103.8 | $\mathrm{C_2H_4(g)}$ | +52.3 |
| $\mathrm{CaCO_3(s)}$ | −1,207 | $\mathrm{CaO(s)}$ | −635 |

**Example 1.** Combustion of ethanol: $\mathrm{C_2H_5OH + 3\,O_2 \rightarrow 2\,CO_2 + 3\,H_2O(l)}$.

$[2(-393.5) + 3(-285.8)] - [-277.7 + 0] = -1{,}644.4 + 277.7 = -1{,}366.7$ kJ/mol.

**Example 2. Backward.** Glucose burns with $\Delta H = -2{,}803$ kJ/mol. Check its $\Delta H_f^\circ$. $6(-393.5) + 6(-285.8) - x = -2{,}803$: $x = -4{,}075.8 + 2{,}803 = -1{,}273$.

## Method 2: enthalpies of combustion

If you know the heat with which each substance **burns**, it is the other way around: **reactants minus products**.

$$
\Delta H^\circ = \sum n\,\Delta H_c^\circ(\text{reactants}) - \sum n\,\Delta H_c^\circ(\text{products})
$$

Why? All of them end in the same place, $\mathrm{CO_2}$ and water. Combustion tells you the depth of the well **below** each substance.

**Example 3.** $\mathrm{C_2H_4 + H_2 \rightarrow C_2H_6}$. Combustion: −1,411, −286 and −1,560. $\Delta H = (-1{,}411 - 286) - (-1{,}560) = -137$ kJ.

![Three levels on a vertical scale: the elements at zero, methane and oxygen below, and carbon dioxide and water at the bottom. Arrows show formation, combustion and how they add up.](/figures/enthalpy-levels.svg)

## Method 3: bond energies

A reaction **breaks** bonds, which costs energy, and **forms** others, which gives it back.

$$
\Delta H \approx \sum E(\text{bonds broken}) - \sum E(\text{bonds formed})
$$

| Bond | kJ/mol | Bond | kJ/mol | Bond | kJ/mol |
| --- | --- | --- | --- | --- | --- |
| H–H | 436 | C–C | 347 | C–O | 351 |
| C–H | 414 | C=C | 611 | C=O (in $\mathrm{CO_2}$) | 799 |
| O–H | 464 | C≡C | 837 | O=O | 498 |
| N–H | 389 | N≡N | 946 | H–Cl | 431 |
| Cl–Cl | 243 | C–Cl | 339 | | |

**Always draw the molecules.** Most of the mistakes come from counting badly.

**Example 4.** $\mathrm{CH_4(g) + 2\,O_2(g) \rightarrow CO_2(g) + 2\,H_2O(g)}$. Broken: 4 C–H and 2 O=O: $1{,}656 + 996 = 2{,}652$. Formed: 2 C=O and 4 O–H: $1{,}598 + 1{,}856 = 3{,}454$. $\Delta H = -802$ kJ. With formation: $-393.5 + 2(-241.8) + 74.8 = -802.3$. Very good.

**Example 5.** $\mathrm{C_2H_4 + H_2 \rightarrow C_2H_6}$. Broken: C=C and H–H (the 4 C–H stay): 1,047. Formed: C–C and 2 C–H: 1,175. $\Delta H = -128$ kJ. The exact value is −137. Why isn't it the same? A C–H bond isn't identical in every molecule, and the table gives an **average**.

## Which one should I use?

The one for which you have the data. If you have several, **formation** is the most exact. **Bonds** give an estimate, only for gases, and an explanation: a reaction is exothermic when the new bonds are **stronger** than the old ones.

**Breaking bonds always costs energy.** You will read that ATP or gasoline "stores energy in its bonds" and gives it off when they break. It is the other way around. The energy comes from the bonds that are **formed** afterward.

## Your turn

**What is the enthalpy of formation of O₂ gas, and why?** It is zero, because it is an element in its usual state and forms from itself.

**Why is the order products minus reactants with formation and the reverse with combustion?** Formation starts from the elements, and combustion ends in CO₂ and water, so the arrows point opposite ways.

**Is breaking a bond exothermic or endothermic?** Endothermic, always. Energy is given off when a bond is formed.

**Why do bond energies give only an approximate result?** They are averages over many molecules, and the same bond is somewhat different in each one.

**When is a reaction exothermic, in terms of bonds?** When the bonds that are formed are stronger, in total, than those that are broken.

## What to take away

With enthalpies of formation, products minus reactants, and elements are zero. With enthalpies of combustion, reactants minus products. With bonds, broken minus formed, only for gases and approximately. Multiply each number by its coefficient, watch the states, and draw the molecules before you count bonds. All three give the same height difference, seen from three places.
