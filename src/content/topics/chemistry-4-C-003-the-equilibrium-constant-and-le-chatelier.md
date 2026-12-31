---
title: "The Equilibrium Constant and Le Chatelier"
level: 5
subject: chemistry
unit: "F"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "An equilibrium constant is a number that does not depend on how much you put in. That makes it the most useful quantity in equilibrium chemistry."
---
What number describes where a reaction has settled when it reaches
equilibrium? The equilibrium constant is that number. At equilibrium the
forward and the backward reactions are both still running, at the same
rate, so the concentrations stay as they are.

## What is the equilibrium constant?

**The equilibrium constant of a chemical reaction is the value of its
reaction quotient at chemical equilibrium, a state approached by a dynamic
chemical system after sufficient time has elapsed at which its composition
has no measurable tendency toward further change.**

**For a given set of reaction conditions, the equilibrium constant is
independent of the initial analytical concentrations of the reactant and
product species in the mixture.** That is the crucial property, and it is
what makes the constant worth tabulating. You can look it up and predict
the composition of any mixture you like.

**The definition for a general reaction** $\alpha A + \beta B +
\cdots \rightleftharpoons \rho R + \sigma S + \cdots$ is:

$$
K_c = \frac{[R]^\rho[S]^\sigma\cdots}{[A]^\alpha[B]^\beta\cdots}
$$

**Reaction parameters like temperature, solvent, and ionic strength may
all affect the value of the equilibrium constant.** $K_c$ is fixed for
a given temperature, and it changes with temperature.

**There is a second way to write it that connects the equilibrium to
the kinetics.** An equilibrium constant is related to the forward and
backward rate constants, $k_f$ and $k_r$, of the elementary reactions
involved in reaching equilibrium:

$$
K_c = \frac{k_f}{k_r}
$$

**That is a lovely piece of chemistry, because it says the equilibrium
position is decided by how fast the forward reaction is compared with how
fast the backward one is.** A catalyst speeds up both, so it changes the
rate of reaching equilibrium and not the equilibrium itself.

**The constant is also tied to the free energy of the reaction:**

$$
\Delta G^{\ominus} = -RT\ln K
$$

**This expression implies that $K$ must be a pure number and cannot
have a dimension, since logarithms can only be taken of pure numbers.**

## How do you calculate equilibrium concentrations from K?

For the reaction of hydrogen and iodine to form hydrogen iodide:

$$
\mathrm{H_2(g)} + \mathrm{I_2(g)} \rightleftharpoons 2\mathrm{HI(g)}
$$

**The equilibrium constant at a particular temperature is
$K_c = 50$.** Here is the mixture that was set up: 1.00 dm³ of
container, with 0.100 mol dm⁻³ of hydrogen, 0.100 mol dm⁻³ of iodine and
no hydrogen iodide at all.

**The first thing to notice is that the initial concentrations do not
appear in $K_c$ at all, and that is the point.** The constant tells you
where the reaction will stop.

**Step one, set up the table.** Let $x$ be the concentration of hydrogen
that reacts. Then:

| | $\mathrm{H_2}$ | $\mathrm{I_2}$ | $\mathrm{HI}$ |
|---|---|---|---|
| initial / mol dm⁻³ | 0.100 | 0.100 | 0 |
| change / mol dm⁻³ | $-x$ | $-x$ | $+2x$ |
| equilibrium / mol dm⁻³ | $0.100 - x$ | $0.100 - x$ | $2x$ |

**Note the $+2x$.** The coefficient of HI in the equation is 2, so
every mole of hydrogen consumed produces two moles of hydrogen iodide.

**Step two, write the expression.**

$$
K_c = \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} = \frac{(2x)^2}{(0.100 - x)(0.100 - x)} = 50
$$

**Step three, solve.** Take the square root of both sides:

$$
\frac{2x}{0.100 - x} = \sqrt{50} = 7.071
$$

$$
2x = 7.071(0.100 - x) = 0.7071 - 7.071x
$$

$$
9.071x = 0.7071
$$

$$
x = 0.07795\ \text{mol dm}^{-3}
$$

**Step four, the equilibrium concentrations.**

$$
[\mathrm{H_2}] = [\mathrm{I_2}] = 0.100 - 0.07795 = 0.0220\ \text{mol dm}^{-3}
$$

$$
[\mathrm{HI}] = 2(0.07795) = 0.1559\ \text{mol dm}^{-3}
$$

**The check is instant: put the numbers back into the expression.**
$(0.1559)^2 = 0.02430$ and $(0.0220)(0.0220) = 0.000484$, and
$0.02430/0.000484 = 50.2$, which is 50 within rounding.

**A second check is that you should have ended up with most of the
product.** Starting from no hydrogen iodide at all, you finish with
0.156 mol dm⁻³ of it. **That is what a large $K_c$ means: the
equilibrium lies over toward the products.** A $K_c$ of 50 is a reaction
that goes most of the way.

## How is Le Chatelier's principle used quantitatively?

**Le Chatelier's principle says that if the equilibrium of a system is
disturbed by a change in one or more of the determining conditions, the
equilibrium shifts in the direction that tends to counteract the change.**

**The useful way to use it is not to argue in words but to calculate
the reaction quotient and compare.** The reaction quotient $Q$ has the
same form as $K_c$ but is calculated from whatever concentrations you have
right now.

- **If $Q < K_c$, the reaction goes forward.**
- **If $Q > K_c$, the reaction goes backwards.**
- **If $Q = K_c$, the system is at equilibrium.**

**Here is that applied to the same reaction.** Suppose at equilibrium
you add more hydrogen, raising its concentration to 0.200 mol dm⁻³ while
the other two stay as they were.

$$
Q = \frac{(0.1559)^2}{(0.200)(0.0220)} = \frac{0.02430}{0.00440} = 5.5
$$

**$Q = 5.5$ is much less than $K_c = 50$, so the reaction goes
forward, consuming the extra hydrogen.** You can go further and
solve for the new equilibrium:

$$
50 = \frac{(0.1559 + 2y)^2}{(0.200 - y)(0.0220 - y)}
$$

**That quadratic gives $y = 0.0180$ mol dm⁻³, so the new equilibrium has
$[\mathrm{H_2}] = 0.182$, $[\mathrm{I_2}] = 0.0040$ and $[\mathrm{HI}] = 0.192$ mol dm⁻³.** Most of
the iodine has been used up, although it was hydrogen that you added.

**The other levers work the same way.** Raising the pressure of a
reaction with fewer gas molecules on the right shifts it right, because
$Q$ falls when every concentration is multiplied by the same factor and
there are more concentrations in the denominator. Lowering the temperature
favors the exothermic direction, and the van 't Hoff equation shows why:
for an exothermic reaction, when temperature increases $K$ decreases, in
accordance with Le Chatelier's principle.

**One warning about the word "disturbance".** Adding a product to a
sealed vessel of fixed volume is not the same thing as compressing the
whole mixture. In the first case one concentration rises, and in the
second they all do. If you are unsure, work out $Q$ for the new
concentrations and compare it with $K_c$.

## Your turn

**A reaction has $K_c = 4.0 \times 10^{-3}$. Is the equilibrium
favored by reactants or products?** Reactants, because $K_c$ is much less
than 1.

**What does a value of $Q$ of 0.2 mean when $K_c$ is 4.0?** The system
is not at equilibrium and the reaction will go forward, because $Q$ is
much smaller than $K_c$.

**Why does a catalyst not change the equilibrium position?** Because it
speeds up the forward and the backward reaction by the same factor, and
$K_c = k_f/k_r$ is unchanged.

**For $2\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\mathrm{SO_3}$, what happens to the
equilibrium if the pressure is doubled?** It shifts toward the products,
because there are three moles of gas on the left and two on the right.

**An equilibrium mixture at 500 K has $K_c = 20$. What is $K_c$ at 600
K if the reaction is exothermic?** Smaller than 20, because for an
exothermic reaction raising the temperature decreases $K$.

## What to take away

The equilibrium constant is fixed by the temperature and tells you where a
mixture will settle, whatever you started with. $K_c = k_f/k_r$ connects
the equilibrium to the kinetics, and the reaction quotient $Q$ turns
Le Chatelier's principle into arithmetic: compare $Q$ with $K_c$, and the
sign of the difference tells you which way the reaction will go.
