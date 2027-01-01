---
title: "Equilibrium Constants and the Shift of an Equilibrium"
level: 5
subject: chemistry
unit: "F"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "A reaction that has run for an hour has not stopped. It runs forward and backward at the same speed, and one number says where it settles."
---
How can a reaction that has not stopped be in balance? After an hour it
may look finished, yet it is still running forward and backward, at the
same speed. The balance point can be predicted to several figures,
because a single number governs it.

## Is equilibrium a balance of rates or amounts?

**Chemical equilibrium is the state of a reversible reaction in which the forward and reverse reactions proceed at the same rate, so that the composition of the mixture does not change with time.** It is a dynamic state: the forward reaction is still running and so is the reverse one, and the stillness is just the two rates matching.

**The equilibrium constant is the value of the reaction quotient when the two rates match, and it depends only on the temperature, not on how much you started with.** That is what makes equilibrium useful: once you have measured $K$, you can find the composition of any mixture without running the reaction.

## What are the three forms of the equilibrium constant?

**The expression depends on how you choose to measure the amounts.** For a general reaction

$$
\alpha A + \beta B \rightleftharpoons \rho R + \sigma S
$$

**The constant written in terms of concentrations is:**

$$
K_c = \frac{[R]^{\rho}[S]^{\sigma}}{[A]^{\alpha}[B]^{\beta}}
$$

**The constant written in terms of partial pressures is $K_p$, with the partial pressures in the place of the concentrations, and the two are related by the change in the number of moles of gas.** With $\Delta n$ the moles of gas on the product side minus the moles on the reactant side:

$$
K_p = K_c(RT)^{\Delta n}
$$

**The ammonia synthesis has four moles of gas on the left and two on the right, so $\Delta n = -2$, and at 723 K, $RT$ is $60.11$ L·bar/mol, so $K_p = K_c \times 1/(60.11)^2 = K_c \times 2.77 \times 10^{-4}$.**

**The careful point is that $K$ itself is dimensionless, because it is built from activities, while the $K_c$ computed from concentrations carries the dimension of concentration to the power $\Delta n$.**

## How do you work out an equilibrium composition?

The reaction is $A + B \rightleftharpoons C + D$ with $K_c = 16.0$, starting with 0.500 mol/L each of $A$ and $B$ and nothing of $C$ or $D$.

**The method is to let $x$ be the concentration of $C$ that forms, and to write the same $x$ against everything the stoichiometry connects.**

$$
[A] = 0.500 - x \qquad [B] = 0.500 - x \qquad [C] = x \qquad [D] = x
$$

**Substituting into the expression for $K_c$ gives:**

$$
16.0 = \frac{x \times x}{(0.500 - x)(0.500 - x)} = \left(\frac{x}{0.500 - x}\right)^2
$$

**Taking the square root gives $x/(0.500 - x) = 4$. That means $x = 2.00 - 4x$, so $x = 0.400$ mol/L.** The check is easy: $0.400^2/(0.100 \times 0.100) = 16.0$.

**The mixture holds 0.100 mol/L each of $A$ and $B$, and 0.400 mol/L each of $C$ and $D$.**

## How is the equilibrium constant related to free energy?

**The equilibrium constant is not an independent fact about a reaction, and it can be computed from thermodynamics.** The standard Gibbs energy change of the reaction is tied to $K$ by

$$
\Delta G^{\circ} = -RT \ln K
$$

**For the reaction above, with $K = 16.0$ at 298.15 K:**

$$
\Delta G^{\circ} = -(8.314\ \text{J mol}^{-1}\text{K}^{-1})(298.15\ \text{K})\ln 16.0 = -6.87\ \text{kJ/mol}
$$

**The general form carries the reaction quotient $Q$, the same expression built from the concentrations as they are right now:**

$$
\Delta G = \Delta G^{\circ} + RT \ln Q
$$

**At equilibrium $Q = K$ and $\Delta G = 0$, and away from equilibrium the sign of $\Delta G$ says which way the reaction runs.**

**Temperature enters through the van 't Hoff equation:**

$$
\ln K_2 = \ln K_1 - \frac{\Delta H^{\circ}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)
$$

**A reaction with $\Delta H^{\circ} = +50.0$ kJ/mol and $K = 4.0 \times 10^{-3}$ at 500 K has, at 600 K:**

$$
\ln K_2 = \ln(4.0 \times 10^{-3}) - \frac{50{,}000}{8.314}\left(\frac{1}{600} - \frac{1}{500}\right) = -5.521 + 2.005 = -3.516
$$

**$K_2 = 2.97 \times 10^{-2}$, more than seven times larger.** An
endothermic reaction gets more favorable as it gets hotter.

## How do you apply Le Chatelier quantitatively?

**Henry Louis Le Chatelier stated the principle in 1884, and Karl Ferdinand Braun discovered it independently in 1887:** *If the equilibrium of a system is disturbed by a change in one or more of the determining factors, the system tends to adjust itself to a new equilibrium by counteracting as far as possible the effect of the change.*

**The word "counteracting" is doing a lot of work, and the numbers show how weakly the system pushes back.** Take the same equilibrium at the same temperature, and add 0.500 mol/L of $A$ to the mixture that has already reached equilibrium.

**The new starting point is $[A] = 0.600$, $[B] = 0.100$, $[C] = 0.400$, $[D] = 0.400$, and the system shifts right by $y$:**

$$
\frac{(0.400 + y)^2}{(0.600 - y)(0.100 - y)} = 16.0
$$

**Expanding and collecting gives $15y^2 - 12y + 0.80 = 0$, and the physical root is $y = 0.0734$ mol/L.** A disturbance of 0.500 mol/L produces a response of 0.0734 mol/L, and the response is opposite in sign to the disturbance.

**Three qualifications matter.** A catalyst speeds up both directions equally and leaves $K$ and the composition where they were. An inert gas added at constant volume does not shift the equilibrium at all. A change of temperature is the one disturbance that changes $K$ itself.

**A change of volume does shift the position, and the rule is about the number of moles of gas.** The side with fewer moles of gas is favored when the pressure is raised, and there is no effect when the number of moles is the same on each side of the equation.

## Your turn

**What is the difference between the equilibrium constant and the equilibrium composition?** The constant is fixed by the temperature, and the composition is the set of concentrations that satisfy it. The composition depends on what you put in the flask.

**A reaction has $K_c = 250$ for $A \rightleftharpoons 2B$, and $B$
starts at 0.100 mol/L with no $A$. What is $[B]$ at equilibrium?** Let
$x$ be the concentration of $A$ formed, so $[A] = x$ and
$[B] = 0.100 - 2x$. Then $250 = (0.100 - 2x)^2/x$, giving
$x = 4.0 \times 10^{-5}$ mol/L, so $[B] = 0.0999$ mol/L. With a constant
this large, almost no $A$ forms.

**Why is $K$ dimensionless when $K_c$ appears to have units?** Because
the thermodynamic constant is built from activities, which are pure
numbers. Each activity is a concentration divided by the standard value,
1 mol/L, so the units cancel. $K_c$ seems to have units only when that
division is left out.

**An exothermic reaction has $\Delta H^{\circ} = -80.0$ kJ/mol and
$K = 5.0 \times 10^{4}$ at 298 K. Is $K$ larger or smaller at 500 K?**
Smaller, because an exothermic reaction is less favored as it gets
hotter: $\ln K_2 = 10.82 - 13.05 = -2.23$, so $K_2 = 0.11$.

**What happens to the equilibrium of $\mathrm{N_2} + 3\mathrm{H_2} \rightleftharpoons 2\mathrm{NH_3}$ when the pressure is raised by compressing the vessel?** It shifts toward the ammonia, because four moles of gas become two and the side with fewer moles of gas is favored. The equilibrium constant itself does not change.

## What to take away

The equilibrium constant is the single number that says where a reversible reaction settles at a given temperature, and everything else follows from it: the composition, the effect of adding a reagent, the effect of squeezing the vessel. Le Chatelier's principle is the qualitative shadow of the same arithmetic.
