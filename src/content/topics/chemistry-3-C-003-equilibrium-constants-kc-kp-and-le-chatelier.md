---
title: "Equilibrium Constants: Kc, Kp, and Le Chatelier"
level: 3
subject: chemistry
unit: "C"
order: 3
status: "available"
video: null
duration: null
cover: "A reaction that has stopped changing is not a reaction that has stopped. The number that says where it stopped is the equilibrium constant."
---
Seal a flask of hydrogen and iodine and leave it. And over the course of a
few minutes HI appears, and then stops appearing.

And it has not stopped. The reverse reaction is running just as fast, and
the number that tells you the balance between the two directions is the
equilibrium constant.

## What the constant is

**The equilibrium constant of a chemical reaction is the value of its
reaction quotient at chemical equilibrium, a state approached by a dynamic
chemical system after sufficient time has elapsed at which its composition
has no measurable tendency towards further change. For a given set of
reaction conditions, the equilibrium constant is independent of the
initial analytical concentrations of the reactant and product species in
the mixture.**

**And that independence is the striking thing about it.** Change the
amount you start with, and you change how much product there is at
equilibrium, but the ratio that the expression evaluates to stays exactly
the same.

**And the expression itself, for a reaction $\alpha\mathrm{A} + \beta\mathrm{B}
+ \cdots \rightleftharpoons \rho\mathrm{R} + \sigma\mathrm{S} + \cdots$, is
built out of concentrations:**


$$
K_c = \frac{[\mathrm{R}]^\rho [\mathrm{S}]^\sigma \ldots}{[\mathrm{A}]^\alpha [\mathrm{B}]^\beta \ldots}
$$


**And the powers are the stoichiometric coefficients, and that is not
decoration.** A reaction written as H₂ + I₂ ⇌ 2HI has $K_c = [HI]^2 /
([H_2][I_2])$, and one written as ½H₂ + ½I₂ ⇌ HI has $K_c = [HI] /
([H_2]^{1/2}[I_2]^{1/2})$, and the two are the same constant because
squaring the second expression gives the first.

**And there is a second form, for gases, and this is the one that makes
the pressure story work.** If X is a gas, instead of [X] the numerical
value of the partial pressure $P_X$ in bar is used, and the result is
$K_p$:


$$
K_p = \frac{p_{\mathrm{S}}^\sigma p_{\mathrm{T}}^\tau}{p_{\mathrm{A}}^\alpha p_{\mathrm{B}}^\beta} = \frac{X_{\mathrm{S}}^\sigma X_{\mathrm{T}}^\tau}{X_{\mathrm{A}}^\alpha X_{\mathrm{B}}^\beta} P^{\sigma+\tau-\alpha-\beta} = K_X P^{\sigma+\tau-\alpha-\beta}
$$


**And the difference between $K_c$ and $K_p$ is entirely the change in the
number of moles of gas.** For the ammonia reaction, N₂ + 3H₂ ⇌ 2NH₃,
there are 4 moles of gas on the left and 2 on the right, so $\Delta n = -2$
and:


$$
K_p = K_c(RT)^{\Delta n} = K_c(RT)^{-2}
$$


**And the exponent is negative, and that single sign is the entire
explanation of why the Haber process runs at 200 atmospheres.**

## Worked calculation: an ICE table

**And here is the standard way of solving an equilibrium problem, and the
method has a name that makes it easy to remember.** Set up an initial
row, a change row, and an equilibrium row, and the initials are what give
it its name.

**And the problem is this.** A mixture of 0.100 mol dm⁻³ H₂ and 0.100
mol dm⁻³ I₂ is sealed in a vessel at a temperature where $K_c = 16.0$ for
H₂ + I₂ ⇌ 2HI. What is the equilibrium concentration of HI?

**And the ICE table is:**

| | H₂ | I₂ | HI |
|---|---|---|---|
| Initial | 0.100 | 0.100 | 0 |
| Change | −x | −x | +2x |
| Equilibrium | 0.100 − x | 0.100 − x | 2x |

**And the change row is set by the stoichiometry, and that is the part
people get wrong.** For every 1 mol of H₂ consumed, 1 mol of I₂ is
consumed and 2 mol of HI are made, so the HI row carries a 2.

**And then the equilibrium constant expression:**


$$
K_c = \frac{[HI]^2}{[H_2][I_2]} = \frac{(2x)^2}{(0.100 - x)(0.100 - x)} = 16.0
$$


**And this is a perfect square, and taking the square root of both sides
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


**And so the equilibrium concentrations are:**


$$
[HI] = 2x = 0.1333\ \text{mol dm}^{-3}, \qquad [H_2] = [I_2] = 0.0333\ \text{mol dm}^{-3}
$$


**And the check is to put those numbers back into the expression:**


$$
\frac{(0.1333)^2}{(0.0333)(0.0333)} = \frac{0.01777}{0.001109} = 16.0
$$


**And it comes back to 16.0, which it must, because that is where it
started.**

## Le Chatelier, made quantitative

**And the principle itself, stated plainly, is this.** If the equilibrium
of a system is disturbed by a change in one or more of the determining
factors (as temperature, pressure, or concentration) the system tends to
adjust itself to a new equilibrium by counteracting as far as possible the
effect of the change.

**And the name is worth keeping.** The principle was enunciated in 1884 by
Henry Louis Le Chatelier, extending the reasoning from the Van 't Hoff
relation on temperature, and sometimes it is credited to Karl Ferdinand
Braun, who discovered it independently in 1887.

**And the three cases behave differently, and the difference matters.**

**And changing the concentration shifts the position.** Adding more
reactant shifts the equilibrium towards the products, and removing a
product shifts it towards the products too, and the mechanism is the same
in both: the reaction quotient moves away from $K_c$ and the reaction runs
in whichever direction brings it back.

**And changing the pressure only matters when the number of moles of gas
changes.** For the ammonia reaction the number of moles changes from 4 to
2, and an increase of pressure by system compression will result in
appreciably more ammonia in the equilibrium mixture.

**And there is a subtlety that catches people out, and the article is
explicit about it.** Adding an inert gas into a gas-phase equilibrium at
constant volume does not result in a shift. And if the pressure is
increased by the addition of an inert gas, then neither the composition at
equilibrium nor the equilibrium constant are appreciably affected, because
the partial pressures remain constant.

**And changing the temperature shifts the equilibrium, and it is the only
one of the three changes that alters the equilibrium constant itself.**
For ideal-gas reactions $K_p$ is independent of pressure, and it is the
temperature that moves it, through the Van 't Hoff relation. And the
direction is the one you can predict without the equation: raising the
temperature shifts an equilibrium in the endothermic direction, the
direction that absorbs heat, and lowering it shifts the equilibrium in the
exothermic direction.

**And for the ammonia reaction the enthalpy change is −92 kJ mol⁻¹**, so
the forward reaction is exothermic, which is why the industrial process
runs at a compromise temperature of about 450 °C rather than as hot as it
could go.

## The worked example: what pressure does to ammonia

**And here is the calculation that ties the two halves of the lesson
together.** Take the ammonia reaction at 450 K with $K_c = 0.50$ in
concentration units, and convert it to the pressure form using R = 0.08206
dm³ atm mol⁻¹ K⁻¹ and $\Delta n = -2$:


$$
K_p = K_c(RT)^{-2} = 0.50 \times (0.08206 \times 450)^{-2} = 0.50 \times (36.93)^{-2}
$$



$$
\boxed{K_p = 3.67 \times 10^{-4}\ \text{atm}^{-2}}
$$


**And now the physical reading of that number.** Because $K_p$ is small,
the equilibrium mixture at that temperature is mostly unreacted nitrogen
and hydrogen rather than ammonia, and because the exponent of the total
pressure is negative, raising the pressure raises the amount of ammonia.

**And this is the same argument that runs the Haber process**, where a
pressure of about 200 atmospheres is used precisely because the reaction
takes four moles of gas and gives two.

## Your turn

**A: why is the equilibrium constant independent of the initial
concentrations?** Because it is the value of the reaction quotient at
equilibrium, and the equilibrium composition is determined by the constant
itself rather than by where the system started.

**A: a reaction has Kc = 4.0 for 2SO₂ + O₂ ⇌ 2SO₃. What is the
expression?** $K_c = [SO_3]^2 / ([SO_2]^2[O_2])$.

**A: what is Δn for the reaction N₂ + 3H₂ ⇌ 2NH₃, and what does that
tell you?** Δn = 2 − 4 = −2, so raising the pressure increases the amount
of ammonia in the equilibrium mixture.

**A: a mixture of 0.200 mol dm⁻³ A and 0.200 mol dm⁻³ B is allowed to
react for A + B ⇌ 2C where $K_c = 4.0$. What is [C] at equilibrium?**
$x^2/(0.200-x)^2 = 4.0$, so $2x = 4(0.200-x)$, giving $6x = 0.800$ and
$x = 0.1333$, so [C] = 0.267 mol dm⁻³.

**A: why does adding an inert gas at constant volume not shift a gas-phase
equilibrium?** The partial pressures of the reacting gases stay the same,
so the reaction quotient is unchanged and the equilibrium is undisturbed.

## What to take away

The equilibrium constant is the value the reaction quotient takes at
equilibrium, and it does not depend on where you started from, only on the
temperature. $K_c$ uses concentrations and $K_p$ uses partial pressures,
and the two are connected by $K_p = K_c(RT)^{\Delta n}$, which is why the
sign of $\Delta n$ decides whether pressure favours the products. Le
Chatelier's principle then follows from the mathematics rather than
preceding it: any disturbance moves the reaction quotient away from $K$,
and the reaction runs in whichever direction brings it back.
