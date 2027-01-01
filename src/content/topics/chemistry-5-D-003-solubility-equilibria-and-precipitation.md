---
title: "Solubility Equilibria and Precipitation"
level: 5
subject: chemistry
unit: "F"
order: 11
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A pinch of salt can pull a solid back out of a saturated solution. One equilibrium constant explains why the amount left in solution falls by a factor of 750."
---
Why does adding a pinch of salt to a saturated solution make some of the
solid come back out? It happens when the salt shares one of its ions
with the dissolved substance, and one equilibrium constant explains how
much comes out.

## What is a solubility equilibrium?

**Solubility equilibrium is the state in which a compound in the solid
phase is in chemical equilibrium with a solution of that compound, with
the rates of dissolution and precipitation equal.** A solution holding
as much as it can is saturated, and the concentration of the solute in
it is the solubility. A solution holding more than that is
supersaturated and will precipitate if a seed crystal is dropped in.

**The constant that describes it comes from the same thermodynamics as every other equilibrium constant, with one convenient simplification.** The activity of a pure solid is, by definition, exactly 1, so the solid drops out, and for a salt $A_pB_q$ you are left with

$$
K_{sp} = [A]^p[B]^q
$$

**What that expression looks like depends on how the compound
dissolves.** A molecular solid such as sucrose dissolves without
dissociating, and a little over 2 kg of it dissolves in 1 kg of water at
25 °C, which makes about 2.6 mol in each liter of solution. An ionic
salt dissociates, and the constant is a solubility product. A weak acid
or base dissolves with ionization, so its solubility then depends on the
pH.

## How do you work out the solubility product?

The dissolution is

$$
\mathrm{AgCl(s)} \rightleftharpoons \mathrm{Ag^+(aq)} + \mathrm{Cl^-(aq)}
$$

**The concentrations of the two ions are equal, because one formula unit makes one of each, so with $s$ the molar solubility:**

$$
K_{sp} = s \times s = s^2 = 1.77 \times 10^{-10}
$$

$$
s = \sqrt{1.77 \times 10^{-10}} = 1.33 \times 10^{-5}\ \text{mol/L}
$$

**The molar mass of silver chloride is 143.32 g/mol, so a saturated solution holds $1.33 \times 10^{-5} \times 143.32 = 1.9\ \text{mg/L}$ of it.**

**A salt with unequal ions works differently, and the stoichiometry has to be carried through.** Barium iodate has $K_{sp} = 1.57 \times 10^{-9}$, and

$$
\mathrm{Ba(IO_3)_2(s)} \rightleftharpoons \mathrm{Ba^{2+}(aq)} + 2\mathrm{IO_3^-(aq)} \qquad K_{sp} = [\mathrm{Ba^{2+}}][\mathrm{IO_3^-}]^2 = s(2s)^2 = 4s^3
$$

**$s = (1.57 \times 10^{-9}/4)^{1/3} = 7.32 \times 10^{-4}$ mol/L.**

## What is the common-ion effect?

**Now add a soluble salt that supplies one of the ions already in the
solution.** The equilibrium shifts back toward the solid to use up some
of the extra ion, and the solubility falls.

**For silver chloride in 0.010 mol/L sodium chloride, the chloride is already there, so:**

$$
1.77 \times 10^{-10} = s(0.010 + s) \approx 0.010 s
$$

$$
s = \frac{1.77 \times 10^{-10}}{0.010} = 1.77 \times 10^{-8}\ \text{mol/L}
$$

**That is about 750 times less soluble than in pure water, and the mass falls from 1.9 mg/L to 2.5 micrograms per liter.** The barium iodate numbers behave the same way: the solubility in pure water is $7.32 \times 10^{-4}$ mol/L, and in 0.0200 mol/L barium nitrate it is $1.40 \times 10^{-4}$ mol/L, about five times smaller.

**The effect is useful far outside the laboratory.** Water from chalk
and limestone aquifers is softened by adding sodium carbonate, which
precipitates the calcium carbonate. Soaps are sodium salts of fatty
acids, and adding sodium chloride reduces their solubility so the soap
precipitates. Sea water, with its sodium ions, stops soap from lathering
for the same reason. In gravimetric analysis the common-ion effect makes
the precipitation of silver chloride effectively complete.

**There is an exception worth knowing, because it goes the other way.** Copper(I) chloride is insoluble in water but dissolves in concentrated hydrochloric acid, because the chloride forms a soluble complex ion with the copper. Silver chloride dissolves in concentrated ammonia for the same reason, forming the diamminesilver(I) ion. A salt with no ion in common changes solubility only slightly, by altering activity coefficients.

## How do you decide whether something will precipitate?

**The practical question is not always how much dissolves, but whether a solid appears at all.** The test is the reaction quotient: form $Q$ from the concentrations as they are after mixing, and compare it with $K_{sp}$.

**Here is calcium sulfate, with $K_{sp} = 4.93 \times 10^{-5}$, and the question is whether mixing a solution of calcium chloride with one of sodium sulfate gives a precipitate.**

**Mix 1: 50.0 mL of 0.010 mol/L calcium chloride with 50.0 mL of 0.010 mol/L sodium sulfate.** The total volume doubles, so each ion ends up at half its starting concentration:

$$
[\mathrm{Ca^{2+}}] = 5.0 \times 10^{-3}\ \text{mol/L} \qquad [\mathrm{SO_4^{2-}}] = 5.0 \times 10^{-3}\ \text{mol/L}
$$

$$
Q = (5.0 \times 10^{-3})(5.0 \times 10^{-3}) = 2.5 \times 10^{-5}
$$

**$Q$ is smaller than $K_{sp}$, so no precipitate forms, and the
solution stays clear.** The molar solubility of calcium sulfate on its
own is $\sqrt{4.93 \times 10^{-5}} = 7.02 \times 10^{-3}$ mol/L, which
is 0.956 g/L using a molar mass of 136.13 g/mol. The measured solubility
is about twice that, around 0.015 mol/L, because ions with two charges
attract one another strongly in solution and the simple formula leaves
that out.

**Mix 2: 50.0 mL of 0.10 mol/L calcium chloride with 50.0 mL of 0.10
mol/L sodium sulfate.** Now both ions end up at $5.0 \times 10^{-2}$
mol/L, so

$$
Q = (5.0 \times 10^{-2})(5.0 \times 10^{-2}) = 2.5 \times 10^{-3}
$$

**$Q$ is now about fifty times larger than $K_{sp}$, so the solution is
supersaturated and calcium sulfate comes out as a solid.** Starting with
solutions ten times stronger is the whole difference between a clear
mixture and a cloudy one. When $Q$ is only just above $K_{sp}$ the
simple test is not reliable, because of the same attraction between
ions.

**One more effect changes the answer with temperature.** Solubility products are functions of temperature, and when the dissolution is endothermic the solubility rises with the temperature, which is the basis of recrystallization as a way of purifying a solid. A freshly made precipitate left standing in the hot solution it came from grows purer and larger, a process called digestion, driven by Ostwald ripening.

## Your turn

**What is the molar solubility of silver bromide if its $K_{sp}$ is $5.4 \times 10^{-13}$?** For a 1:1 salt, $s = \sqrt{K_{sp}} = 7.3 \times 10^{-7}$ mol/L.

**A solution holds 0.0010 mol/L of silver ions and 0.0010 mol/L of
chloride ions. Does silver chloride, with
$K_{sp} = 1.77 \times 10^{-10}$, precipitate?**
$Q = (0.0010)(0.0010) = 1.0 \times 10^{-6}$, which is more than five
thousand times larger than $K_{sp}$, so yes.

**Why does the common-ion effect make a precipitation more complete in gravimetric analysis?** Because the added common ion drives the equilibrium back toward the solid, which lowers the concentration of the ion being measured in the filtrate to a negligible level.

**What molar solubility does $K_{sp} = 4.93 \times 10^{-5}$ predict for
calcium sulfate in 0.100 mol/L calcium chloride?**
$K_{sp} = (0.100 + s)s \approx 0.100 s$, so $s = 4.93 \times 10^{-4}$
mol/L, which is 0.0671 g/L.

**Why does silver chloride dissolve in concentrated ammonia when it will not dissolve in water?** Because the ammonia forms the soluble diamminesilver(I) complex ion, which removes free silver ions from solution, and the dissolution equilibrium shifts to the right.

## What to take away

The solubility product is an equilibrium constant like any other, and it fixes the maximum amount of a salt that can sit in solution. Adding a common ion lowers that maximum by a factor that can run into hundreds, and comparing a reaction quotient with $K_{sp}$ tells you in one line whether a solid appears when two solutions are mixed.
