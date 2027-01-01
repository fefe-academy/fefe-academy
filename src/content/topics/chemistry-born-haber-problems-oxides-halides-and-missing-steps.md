---
title: "Born-Haber Problems: Oxides, Halides and Missing Steps"
level: 5
subject: chemistry
unit: "B"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A closed loop of energies lets you find the one that nobody can measure. Count every mole and every sign, and it even tells you why some compounds don't exist."
---
On an evening in March 1962, Neil Bartlett was alone in his laboratory in Vancouver. In every chemistry book of the world, it said that xenon reacts with nothing. But Bartlett had noticed two numbers. He'd just made a salt in which a red gas had torn an electron away from an oxygen molecule. And xenon holds its electron no more tightly than oxygen does. He estimated the lattice energy, added everything up, and saw that it ought to work. He let the two gases meet. In an instant, there was an orange solid on the glass. He ran out into the hall to tell somebody. There was nobody there.

## The loop

There are two ways to get from the elements to a crystal: directly, or by way of gaseous ions. Energy doesn't care about the way. So

$$
\Delta H_f = (\text{make gaseous atoms}) + (\text{make ions}) + U
$$

For a compound $\mathrm{MX_n}$, go through this list and **multiply each by the number of moles**:

| Step | Sign | How many times? |
|---|---|---|
| metal becomes a gas (sublimation) | $+$ | once for each M |
| electrons taken from M: $I_1$, $I_2$, … | $+$ | every one of them, up to the charge |
| molecule $\mathrm{X_2}$ becomes atoms | $+$ | half a bond for each X |
| electrons given to X: $E_A$ | usually $-$ | once for each X |
| ions become a crystal: $U$ | $-$ | once |

## A halide with two

**Example 1.** Find $U$ of $\mathrm{CaCl_2}$. Data in kJ/mol: $\Delta H_f = -796$; sublimation 178; $I_1 = 590$, $I_2 = 1{,}145$; $\mathrm{Cl{-}Cl}$ 243; $E_A = -349$.

$$
-796 = 178 + 590 + 1{,}145 + 243 + 2(-349) + U
$$

$$
U = -796 - 1{,}458 = -2{,}254 \text{ kJ/mol}
$$

Two chlorides: one whole bond, not half of one, and **two** affinities. Leaving out one of the twos is the classic mistake.

![The cycle of calcium chloride as a staircase. Going up there are sublimation, two ionizations and the breaking of a bond, and going down two affinities and the large step of the lattice energy.](/figures/bh-cacl2.svg)

## An oxide: the second electron has to be forced

**Example 2.** $\mathrm{MgO}$: $\Delta H_f = -602$; sublimation 147; $I_1 = 738$, $I_2 = 1{,}451$; $\mathrm{O{=}O}$ 498; $E_{A1} = -141$, $E_{A2} = +744$.

Look at the last one. It's **positive**. $\mathrm{O^{-}}$ is already negative, and a second electron is pushed away. You have to force it in.

$$
U = -602 - (147 + 738 + 1{,}451 + 249 - 141 + 744) = -602 - 3{,}188 = -3{,}790
$$

A free $\mathrm{O^{2-}}$ doesn't exist. It falls apart at once. Only the enormous energy of the crystal pays for it.

## The missing step can be any of them

The loop is one equation. Whatever's unknown, bring it to one side.

**Example 3.** Find the electron affinity of fluorine from $\mathrm{KF}$: $\Delta H_f = -567$; sublimation 89; $I_1 = 419$; $\mathrm{F{-}F}$ 158; $U = -821$.

$$
E_A = -567 - 89 - 419 - 79 + 821 = -333 \text{ kJ/mol}
$$

Measured directly with lasers: −328. For a long time, this loop was the **only** way to get affinities.

## Why is there no $\mathrm{NaCl_2}$?

Now it gets exciting. You can calculate compounds that nobody has ever made.

**Example 4.** Suppose $\mathrm{Na^{2+}}$ existed. Its lattice would be like that of $\mathrm{MgCl_2}$, about −2,500. The second ionization energy of sodium is 4,562.

$$
\Delta H_f = 108 + 496 + 4{,}562 + 243 - 698 - 2{,}500 = +2{,}211 \text{ kJ/mol}
$$

Far uphill. The second electron comes from the shell of neon, and no lattice can pay for that.

**And why not $\mathrm{CaCl}$?** With a lattice energy of about −720:

$$
\Delta H_f = 178 + 590 + 122 - 349 - 720 = -179
$$

That's **negative**! So it'd be stable compared with the elements. But look at $\mathrm{2\,CaCl \rightarrow Ca + CaCl_2}$: $-796 - 2(-179) = -438$ kJ. It'd turn into $\mathrm{CaCl_2}$ at once. It isn't enough to lie lower than the elements. You have to be lower than all the alternatives.

![The enthalpies of formation of three chlorides of calcium as bars: CaCl slightly negative, CaCl2 very negative and CaCl3 strongly positive.](/figures/three-chlorides.svg)

## When the loop disagrees with the model

You can also calculate $U$ from the charges and distances, as if the ions were hard balls. For $\mathrm{NaCl}$, both ways agree within 3%. For $\mathrm{AgCl}$, the loop says −916 and the ball model about −770. The crystal holds together **better** than it should. So it isn't purely ionic. The silver and the chlorine share their electrons a little, and that's also why it doesn't dissolve. The difference between the two numbers measures something that no one can see.

## Your turn

**For $\mathrm{MgF_2}$, how many times do you count the $\mathrm{F{-}F}$ bond energy and the affinity?** The bond once, since one molecule gives two atoms, and the affinity twice.

**Why is the second electron affinity of oxygen positive?** The ion is already negative and repels the second electron.

**What makes up for the cost of making $\mathrm{Mg^{2+}}$ and $\mathrm{O^{2-}}$?** The very large lattice energy of the crystal with its charges of 2.

**Why doesn't $\mathrm{NaCl_2}$ exist?** The second electron of sodium comes from a full inner shell and costs far more than the lattice could give back.

**What does it mean if the lattice energy from the loop is much larger than from the ionic model?** The bond is partly covalent.

## What to take away

The Born-Haber cycle adds up the steps from the elements to the crystal. Count every ionization up to the charge, half a bond and one affinity for each halogen, and mind that oxygen's second affinity is positive. Any one missing value follows from the others. The cycle also explains which compounds form, and a gap between it and the ionic model shows covalent character.
