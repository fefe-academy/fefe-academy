---
title: "Equilibrium Constants: Kc, Kp, and Le Chatelier"
level: 3
subject: chemistry
unit: "C"
order: 3
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "A flask can look finished while both of its reactions are still running. The equilibrium constant says where the two directions balance."
---
What happens when hydrogen and iodine are sealed in a flask and kept
hot, at about 450 °C? Hydrogen iodide appears, and after a while its
amount stops rising, even though plenty of hydrogen and iodine are left.

The reaction has not stopped. The reverse reaction is running just as
fast, and the number that tells you the balance between the two
directions is the equilibrium constant.

## What is the equilibrium constant?

**The equilibrium constant of a chemical reaction is the value of its reaction quotient at equilibrium.** It is defined at a specific temperature, and it does not change as the reaction proceeds.

**That independence is the striking thing about it.** Change the
amount you start with, and you change how much product there is at
equilibrium, but the ratio that the expression evaluates to stays exactly
the same.

**The expression itself, for a reaction
$\alpha\mathrm{A} + \beta\mathrm{B} + \cdots \rightleftharpoons \rho\mathrm{R} + \sigma\mathrm{S} + \cdots$,
is built out of concentrations:**

$$
K_c = \frac{[\mathrm{R}]^\rho [\mathrm{S}]^\sigma \ldots}{[\mathrm{A}]^\alpha [\mathrm{B}]^\beta \ldots}
$$

**The powers are the coefficients in the balanced equation.** That is
why the same reaction has a different constant if you write it with
every coefficient doubled: the constant is then squared.

**There is a second form, for gases, and this is the one that makes the
pressure story work.** For a gas you can use its partial pressure $p$
instead of its concentration, as long as you measure every pressure in
the same unit, bar or atmospheres. For a gas reaction
$\alpha\mathrm{A} + \beta\mathrm{B} \rightleftharpoons \sigma\mathrm{S} + \tau\mathrm{T}$
the result is $K_p$, written here first with partial pressures and then
with mole fractions $X$ and the total pressure $P$:

$$
K_p = \frac{p_{\mathrm{S}}^\sigma p_{\mathrm{T}}^\tau}{p_{\mathrm{A}}^\alpha p_{\mathrm{B}}^\beta} = \frac{X_{\mathrm{S}}^\sigma X_{\mathrm{T}}^\tau}{X_{\mathrm{A}}^\alpha X_{\mathrm{B}}^\beta} P^{\sigma+\tau-\alpha-\beta} = K_X P^{\sigma+\tau-\alpha-\beta}
$$

**The difference between $K_c$ and $K_p$ is entirely the change in the
number of moles of gas.** For the ammonia reaction, N₂ + 3H₂ ⇌ 2NH₃,
there are 4 moles of gas on the left and 2 on the right, so $\Delta n = -2$
and:

$$
K_p = K_c(RT)^{\Delta n} = K_c(RT)^{-2}
$$

**The exponent is negative because the reaction uses up gas, and that is
why the Haber process runs at about 200 atmospheres.**

## How do you use an ICE table?

Set up an initial row, a change row, and an equilibrium row, and the initials are what give it its name.

**The problem is this.** A mixture of 0.100 mol dm⁻³ H₂ and 0.100
mol dm⁻³ I₂ is sealed in a vessel at a temperature where $K_c = 16.0$ for
H₂ + I₂ ⇌ 2HI. What is the equilibrium concentration of HI?

**The ICE table is:**

| | H₂ | I₂ | HI |
|---|---|---|---|
| Initial | 0.100 | 0.100 | 0 |
| Change | −x | −x | +2x |
| Equilibrium | 0.100 − x | 0.100 − x | 2x |

**The change row is set by the stoichiometry, and that is the part
people get wrong.** For every 1 mol of H₂ consumed, 1 mol of I₂ is
consumed and 2 mol of HI are made, so the HI row carries a 2.

**Then the equilibrium constant expression:**

$$
K_c = \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} = \frac{(2x)^2}{(0.100 - x)(0.100 - x)} = 16.0
$$

**This is a perfect square, and taking the square root of both sides
is the neat way through:**

$$
\frac{2x}{0.100 - x} = 4.0
$$

$$
2x = 0.400 - 4x
$$

$$
6x = 0.400 \quad \Rightarrow \quad x = 0.06667\ \text{mol dm}^{-3}
$$

**The equilibrium concentrations are:**

$$
[\mathrm{HI}] = 2x = 0.1333\ \text{mol dm}^{-3}, \qquad [\mathrm{H_2}] = [\mathrm{I_2}] = 0.0333\ \text{mol dm}^{-3}
$$

**The check is to put those numbers back into the expression:**

$$
\frac{(0.1333)^2}{(0.0333)(0.0333)} = \frac{0.01777}{0.001109} = 16.0
$$

**It comes back to 16.0, which it must, because that is where it
started.**

## How do you apply Le Chatelier quantitatively?

**The principle itself, stated plainly, is this.** If the equilibrium of
a system is disturbed by a change in one or more of the determining
factors (such as temperature, pressure, or concentration) the system
tends to adjust itself to a new equilibrium by counteracting as far as
possible the effect of the change.

**The principle carries the name of a French chemist.** It was
enunciated in 1884 by Henry Louis Le Chatelier, extending the reasoning
from the Van 't Hoff relation on temperature, and sometimes it is
credited to Karl Ferdinand Braun, who discovered it independently in 1887.

**The three cases behave differently, and the difference matters.**

**Changing the concentration shifts the position.** Adding more reactant
shifts the equilibrium toward the products, and so does removing a
product. The mechanism is the same in both: the reaction quotient moves
away from $K_c$ and the reaction runs in whichever direction brings it
back.

**Changing the pressure only matters when the number of moles of gas
changes.** For the ammonia reaction the number of moles changes from 4 to
2, so squeezing the mixture to a higher pressure gives noticeably more
ammonia at equilibrium.

**There is a subtlety that trips people up.** Adding an inert gas
into a gas-phase equilibrium at constant volume does not result in a
shift. If the pressure is increased by the addition of an inert gas,
then neither the composition at equilibrium nor the equilibrium constant
is affected noticeably, because the partial pressures remain constant.

**Changing the temperature shifts the equilibrium, and it is the only one of the three changes that alters the equilibrium constant itself.** For ideal-gas reactions $K_p$ is independent of pressure, and it is the temperature that moves it, through the Van 't Hoff relation. The direction is the one you can predict without the equation: raising the temperature shifts an equilibrium in the endothermic direction, the direction that absorbs heat, and lowering it shifts the equilibrium in the exothermic direction.

**For the ammonia reaction the enthalpy change is −92 kJ mol⁻¹**, so
the forward reaction is exothermic, which is why the industrial process
runs at a compromise temperature of about 450 °C rather than as hot as it
could go.

## How does pressure affect the ammonia equilibrium?

Take the ammonia reaction at 400 °C, which is 673 K, with $K_c = 0.50$
in concentration units. Convert it to the pressure form with pressures
in atmospheres, using R = 0.08206 dm³ atm mol⁻¹ K⁻¹ and $\Delta n = -2$:

$$
K_p = K_c(RT)^{-2} = 0.50 \times (0.08206 \times 673)^{-2} = 0.50 \times (55.23)^{-2}
$$

$$
\boxed{K_p = 1.64 \times 10^{-4}\ \text{atm}^{-2}}
$$

**Now the physical reading of that number.** Because $K_p$ is small, the
equilibrium mixture at that temperature and at ordinary pressure is
almost all unreacted nitrogen and hydrogen, and because the reaction
uses up gas, raising the pressure raises the share of ammonia.

**This is the same argument that runs the Haber process**, where a
pressure of about 200 atmospheres is used precisely because the reaction
takes four moles of gas and gives two.

## Your turn

**Why is the equilibrium constant independent of the initial
concentrations?** At equilibrium the forward and reverse rates are
equal, so the constant equals the ratio of the two rate constants. Those
depend only on temperature, whatever amounts you began with.

**A reaction has Kc = 4.0 for 2SO₂ + O₂ ⇌ 2SO₃. What is the
expression?** $K_c = [\mathrm{SO_3}]^2 / ([\mathrm{SO_2}]^2[\mathrm{O_2}])$.

**What is Δn for the reaction N₂ + 3H₂ ⇌ 2NH₃, and what does it tell you
about pressure?** Δn = 2 − 4 = −2, so raising the pressure increases the
amount of ammonia in the equilibrium mixture.

**A mixture of 0.200 mol dm⁻³ A and 0.200 mol dm⁻³ B is allowed to react
for A + B ⇌ 2C where $K_c = 4.0$. What is [C] at equilibrium?**
$(2x)^2/(0.200-x)^2 = 4.0$, so $2x = 2(0.200-x)$, giving $4x = 0.400$
and $x = 0.100$, so [C] = $2x$ = 0.200 mol dm⁻³.

**Why does adding an inert gas at constant volume not shift a gas-phase
equilibrium?** The partial pressures of the reacting gases stay the same,
so the reaction quotient is unchanged and the equilibrium is undisturbed.

## What to take away

The equilibrium constant is the value the reaction quotient takes at equilibrium, and it does not depend on where you started from, only on the temperature. $K_c$ uses concentrations and $K_p$ uses partial pressures, and the two are connected by $K_p = K_c(RT)^{\Delta n}$, which is why the sign of $\Delta n$ decides whether pressure favors the products. Le Chatelier's principle then follows from the mathematics rather than preceding it: any disturbance moves the reaction quotient away from $K$, and the reaction runs in whichever direction brings it back.
