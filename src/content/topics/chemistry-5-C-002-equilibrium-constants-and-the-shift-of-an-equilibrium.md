---
title: "Equilibrium Constants and the Shift of an Equilibrium"
level: 5
subject: chemistry
unit: "C"
order: 2
status: "available"
video: null
duration: null
cover: "A reaction that has run for an hour has not stopped. It runs forward and backward at the same speed, and one number says where it settles."
---
A reaction that has been running for an hour has not stopped. It runs forward and backward at the same speed, and that balance can be predicted to several figures because it is governed by a single number.

## Equilibrium is a balance of rates, not of amounts

**And chemical equilibrium is the state of a reversible reaction in which the forward and reverse reactions proceed at the same rate, so that the composition of the mixture does not change with time.** And it is a dynamic state: the forward reaction is still running, and so is the reverse one, and the stillness is just the two rates matching.

**And the equilibrium constant is the value of the reaction quotient when the two rates match, and it depends only on the temperature, not on how much you started with.** And that is what makes equilibrium useful: once you have measured $K$, you can find the composition of any mixture without running the reaction.

**And $K$ is not a measure of how much product there is.** And a large $K$ means mostly product, a small $K$ means mostly reactant, and $K = 1$ means equal amounts.

## The equilibrium constant in three forms

**And the expression depends on how you choose to measure the amounts.** And for a general reaction

$$
\alpha A + \beta B \rightleftharpoons \rho R + \sigma S
$$

**And the constant written in terms of concentrations is:**

$$
K_c = \frac{[R]^{\rho}[S]^{\sigma}}{[A]^{\alpha}[B]^{\beta}}
$$

**And the constant written in terms of partial pressures is $K_p$, with the partial pressures in the place of the concentrations, and the two are related by the change in the number of moles of gas.** And with $\Delta n$ the moles of gas on the product side minus the moles on the reactant side:

$$
K_p = K_c(RT)^{\Delta n}
$$

**And the ammonia synthesis has four moles of gas on the left and two on the right, so $\Delta n = -2$, and at 723 K, $RT$ is $60.11$ L·bar/mol, so $K_p = K_c \times 1/(60.11)^2 = K_c \times 2.77 \times 10^{-4}$.**

**And the careful point is that $K$ itself is dimensionless, because it is built from activities, while the $K_c$ computed from concentrations carries the dimension of concentration to the power $\Delta n$.**

## Working out an equilibrium composition

**And here is the ordinary problem: what is in the flask when the reaction has finished.** And the reaction is $A + B \rightleftharpoons C + D$ with $K_c = 16.0$, and you start with 0.500 mol/L of $A$ and 0.500 mol/L of $B$ and nothing of $C$ or $D$.

**And the method is to let $x$ be the concentration of $C$ that forms, and to write the same $x$ against everything the stoichiometry connects.**

$$
[A] = 0.500 - x \qquad [B] = 0.500 - x \qquad [C] = x \qquad [D] = x
$$

**And substituting into the expression for $K_c$ gives:**

$$
16.0 = \frac{x \times x}{(0.500 - x)(0.500 - x)} = \left(\frac{x}{0.500 - x}\right)^2
$$

**And taking the square root gives $x/(0.500 - x) = 4$, so $x = 2.00 - 4x$, so $x = 0.400$ mol/L.** And the check is easy: $0.400^2/(0.100 \times 0.100) = 16.0$.

**And so the mixture holds 0.100 mol/L each of $A$ and $B$, and 0.400 mol/L each of $C$ and $D$.**


## The constant and the free energy

**And the equilibrium constant is not an independent fact about a reaction, and it can be computed from thermodynamics.** And the standard Gibbs energy change of the reaction is tied to $K$ by

$$
\Delta G^{\circ} = -RT \ln K
$$

**And for the reaction above, with $K = 16.0$ at 298.15 K:**

$$
\Delta G^{\circ} = -(8.314\ \text{J mol}^{-1}\text{K}^{-1})(298.15\ \text{K})\ln 16.0 = -6.87\ \text{kJ/mol}
$$

**And the general form carries the reaction quotient $Q$, the same expression built from the concentrations as they are right now:**

$$
\Delta G = \Delta G^{\circ} + RT \ln Q
$$

**And at equilibrium $Q = K$ and $\Delta G = 0$, and away from equilibrium the sign of $\Delta G$ says which way the reaction runs.**

**And temperature enters through the van 't Hoff equation:**

$$
\ln K_2 = \ln K_1 - \frac{\Delta H^{\circ}}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)
$$

**And so a reaction with $\Delta H^{\circ} = +50.0$ kJ/mol and $K = 4.0 \times 10^{-3}$ at 500 K has, at 600 K:**

$$
\ln K_2 = \ln(4.0 \times 10^{-3}) - \frac{50000}{8.314}\left(\frac{1}{600} - \frac{1}{500}\right) = -5.521 + 1.002 = -4.519
$$

**And so $K_2 = 1.09 \times 10^{-2}$.** And an endothermic reaction gets more favorable as it gets hotter.

## Le Chatelier, quantitatively

**And Henry Louis Le Chatelier stated the principle in 1884, and Karl Ferdinand Braun discovered it independently in 1887:** *If the equilibrium of a system is disturbed by a change in one or more of the determining factors, the system tends to adjust itself to a new equilibrium by counteracting as far as possible the effect of the change.*

**And the word "counteracting" is doing a lot of work, and the numbers show how weakly the system pushes back.** And take the same equilibrium at the same temperature, and add 0.500 mol/L of $A$ to the mixture that has already reached equilibrium.

**And the new starting point is $[A] = 0.600$, $[B] = 0.100$, $[C] = 0.400$, $[D] = 0.400$, and the system shifts right by $y$:**

$$
\frac{(0.400 + y)^2}{(0.600 - y)(0.100 - y)} = 16.0
$$

**And expanding and collecting gives $15y^2 - 12y + 0.80 = 0$, and the physical root is $y = 0.0734$ mol/L.** And so a disturbance of 0.500 mol/L produces a response of 0.0734 mol/L, and the response is opposite in sign to the disturbance.

**And three qualifications matter.** And a catalyst speeds up both directions equally and leaves $K$ and the composition where they were. And an inert gas added at constant volume does not shift the equilibrium, because no partial pressure changes. And a change of temperature is the one disturbance that changes $K$ itself.

**And a change of volume does shift the position, and the rule is about the number of moles of gas.** And the side with fewer moles of gas is favored when the pressure is raised, and there is no effect when the number of moles is the same on each side of the equation.

## Your turn

**A: what is the difference between the equilibrium constant and the equilibrium composition?** The constant is fixed by the temperature, and the composition is the set of concentrations that satisfy it. The composition depends on what you put in the flask; the constant does not.

**A: a reaction has $K_c = 250$ for $A \rightleftharpoons 2B$, and $B$ starts at 0.100 mol/L with no $A$. What is $[B]$ at equilibrium?** Let $x$ be the concentration of $A$ formed, so $[A] = x$ and $[B] = 0.100 - 2x$. Then $250 = (0.100 - 2x)^2/x$, giving $x = 0.0363$ mol/L, so $[B] = 0.0274$ mol/L.

**A: why is $K$ dimensionless when $K_c$ appears to have units?** Because the thermodynamic constant is built from activities, which are pure numbers. The concentration quotient has an apparent dimension because each concentration is divided by its standard value of 1 mol/L.

**A: an exothermic reaction has $\Delta H^{\circ} = -80.0$ kJ/mol and $K = 5.0 \times 10^{4}$ at 298 K. Is $K$ larger or smaller at 500 K?** Smaller, because an exothermic reaction is less favored as it gets hotter: $\ln K_2 = 10.82 - 6.78 = 4.04$, so $K_2 = 5.7 \times 10^{1}$.

**A: what happens to the equilibrium of $N_2 + 3H_2 \rightleftharpoons 2NH_3$ when the pressure is raised by compressing the vessel?** It shifts toward the ammonia, because four moles of gas become two and the side with fewer moles of gas is favored. The equilibrium constant itself does not change.

## What to take away

The equilibrium constant is the single number that says where a reversible reaction settles at a given temperature, and everything else follows from it: the composition, the effect of adding a reagent, the effect of squeezing the vessel. Le Chatelier's principle is the qualitative shadow of that arithmetic.
