---
title: "Rate Laws and the Arrhenius Equation"
level: 5
subject: chemistry
unit: "C"
order: 1
status: "available"
updated: "2026-11-29"
video: null
duration: null
cover: "Double the temperature and the rate doubles. Raise it by 60 degrees and the rate multiplies by a hundred. One number explains both."
---
Every chemical process has a clock, and the clock is set by an energy barrier that the reactants must climb before they can become products. Knowing the shape of that clock — how the rate depends on concentration and on temperature — is what lets you run a reactor or keep food from spoiling.

## What a rate law is, and what it is not

**And the rate of a reaction is the change in concentration of a reactant or a product per unit time.** And in a closed system at constant volume it is defined so that

$$
v = -\frac{1}{\nu_i}\frac{d[X_i]}{dt}
$$

**And $\nu_i$ is the stoichiometric coefficient of species $X_i$ in the balanced equation, negative for a reactant and positive for a product.**

**And the rate law says how $v$ depends on the concentrations, and its most common form is a power law:**

$$
v = k[A]^x[B]^y
$$

**And $k$ is the rate constant, $x$ and $y$ are the partial orders of reaction, and their sum is the overall order.** And here is the part that catches people out: **the order of a reaction cannot be read off the stoichiometric coefficients** unless the reaction is a single elementary step. And a reaction written as $2NO_2 \rightarrow N_2O_4$ may turn out to be first order, second order, or something with a fractional order in it.

**And orders are permitted to be zero, fractional, or even negative.** And the pyrolysis of acetaldehyde to methane and carbon monoxide is three-halves order in acetaldehyde, and the conversion of ozone to oxygen in an excess of oxygen is second order in ozone and minus one in the oxygen.

## Finding the order from measured rates

**And the standard method is the method of initial rates.** And you run a series of experiments at one temperature, change one concentration at a time, and measure how the rate responds.

**And here are data for the alkaline hydrolysis of ethyl acetate, in which the ester reacts with hydroxide to give ethanoate and ethanol.** And it is known to be first order in each reactant and second order overall:

| Run | $[CH_3COOC_2H_5]$ (mol/L) | $[OH^-]$ (mol/L) | initial rate (mol/L/s) |
| --- | --- | --- | --- |
| 1 | 0.100 | 0.100 | $1.00 \times 10^{-4}$ |
| 2 | 0.200 | 0.100 | $2.00 \times 10^{-4}$ |
| 3 | 0.100 | 0.200 | $2.00 \times 10^{-4}$ |
| 4 | 0.200 | 0.200 | $4.00 \times 10^{-4}$ |

**And comparing runs 1 and 2, doubling the ester at constant hydroxide doubles the rate, so the order in ester is 1.** And runs 1 and 3 do the same for hydroxide. And run 4 confirms it: double both and the rate goes up fourfold.

**And the rate constant then falls out of any run, and its units tell you the overall order:**

$$
k = \frac{1.00 \times 10^{-4}\ \text{mol/L/s}}{(0.100\ \text{mol/L})(0.100\ \text{mol/L})} = 1.00 \times 10^{-2}\ \text{L mol}^{-1}\text{s}^{-1}
$$

**And the units are the check on everything.** And a rate constant in $\text{s}^{-1}$ belongs to a first-order reaction, and one in $\text{mol L}^{-1}\text{s}^{-1}$ to a second-order one.

## The three integrated rate laws

**And a rate law in differential form has to be integrated before it can be compared with a concentration measured later.**

**And a zero-order reaction runs at a rate set by something other than the concentration, such as a saturated enzyme or a catalytic surface.** And a first-order reaction falls off exponentially, and for a second-order reaction the reciprocal of the concentration is linear in time:

$$
[A]_t = [A]_0 - kt \qquad \text{(zero order)}
$$

$$
\ln[A]_t = \ln[A]_0 - kt \qquad t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k} \qquad \text{(first order)}
$$

$$
\frac{1}{[A]_t} = \frac{1}{[A]_0} + kt \qquad \text{(second order)}
$$

**And a first-order reaction is worth working in full.** And one with a half-life of 23.5 minutes is asked here how long until 90% of it has gone, which means 10% remains.

**And the integrated law rearranged gives $\ln([A]_0/[A]_t) = kt$, and with $[A]_0/[A]_t = 10$:**

$$
t = \frac{\ln 10}{\ln 2} \times t_{1/2} = 3.322 \times 23.5\ \text{min} = 78.1\ \text{min}
$$

**And one warning about these laws.** And when a reactant is in great excess, or a catalyst sits at a fixed concentration, that concentration can be folded into the rate constant, and the reaction is called pseudo-first-order.

## The Arrhenius equation and the activation energy

**And the rate constant itself depends on temperature, and the dependence is exponential.** And Svante Arrhenius proposed the equation in 1889, while working with Wilhelm Ostwald at Leipzig University:

$$
k = A e^{-E_a/RT}
$$

**And $A$ is the pre-exponential factor, $E_a$ is the activation energy in kJ/mol, $R$ is the gas constant $8.314\ \text{J mol}^{-1}\text{K}^{-1}$, and $T$ is the absolute temperature in kelvin.** And the reading is clean: $A$ counts the collisions per second with the right orientation, and $e^{-E_a/RT}$ is the chance that any one of them carries enough energy to clear the barrier.

**And a catalyst works by lowering $E_a$, and it leaves the equilibrium alone.** And the rule of thumb that falls out of the equation is that the rate roughly doubles or triples for every 10 °C of rise, for common values of $E_a$.

## Reading an activation energy off the data

**And taking the logarithm and rearranging turns the equation into a straight line:**

$$
\ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right)
$$

**And so a plot of $\ln k$ against $1/T$ is a straight line with slope $-E_a/R$ and intercept $\ln A$.**

**And here are the numbers: a decomposition has $k = 4.6 \times 10^{-4}\ \text{L mol}^{-1}\text{s}^{-1}$ at 300 K and $k = 1.3 \times 10^{-3}\ \text{L mol}^{-1}\text{s}^{-1}$ at 320 K.** And the ratio of the two logarithms gives $E_a$:

$$
E_a = \frac{R \ln(k_2/k_1)}{(1/T_1) - (1/T_2)} = \frac{8.314 \times 1.0392}{2.0833 \times 10^{-4}} = 4.15 \times 10^{4}\ \text{J/mol} = 41.5\ \text{kJ/mol}
$$

**And the same data predicts the rate constant at a third temperature, 350 K:**

$$
\ln\frac{k_3}{k_2} = \frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_3}\right) = 4988 \times 2.6786 \times 10^{-4} = 1.3359
$$

**And so $k_3 = 1.3 \times 10^{-3} \times e^{1.3359} = 4.9 \times 10^{-3}\ \text{L mol}^{-1}\text{s}^{-1}$, 3.8 times the value at 320 K.**

## Your turn

**Why can the order of a reaction not be deduced from its balanced equation?** Because the equation states stoichiometry, and the order reflects the mechanism.

**A first-order reaction has $k = 2.5 \times 10^{-4}\ \text{s}^{-1}$. What is its half-life?** $t_{1/2} = 0.693/2.5 \times 10^{-4} = 2772\ \text{s}$, which is 46.2 minutes.

**In the ethyl acetate data, what would the rate be with $[CH_3COOC_2H_5] = 0.300$ M and $[OH^-] = 0.200$ M?** $v = k[ester][OH^-] = 6.00 \times 10^{-4}$ mol/L/s.

**What does a plot of $\ln k$ against $1/T$ look like, and what does the slope tell you?** A straight line, because the logarithm of the Arrhenius equation has that form, with slope $-E_a/R$.

**A catalyst lowers the activation energy from 60.0 kJ/mol to 45.0 kJ/mol at 500 K. How much faster is the reaction?** The factor is $e^{15000/(8.314 \times 500)} = e^{3.608}$, so about 37 times faster.

## What to take away

A rate law says how the rate of a reaction depends on concentration, and its order has to be measured rather than assumed from the equation. The integrated forms give the concentration at any later time, and the Arrhenius equation gives the rate constant at any temperature. Together they let you predict how fast a reaction will be under conditions you have never run it in.
