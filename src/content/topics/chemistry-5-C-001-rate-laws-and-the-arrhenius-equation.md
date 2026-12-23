---
title: "Rate Laws and the Arrhenius Equation"
level: 5
subject: chemistry
unit: "C"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Warm a reaction by 10 degrees and its rate roughly doubles. Warm it by 60 and it can run a hundred times faster. One equation explains both."
---
What sets the rate of a chemical process? Most reactions have an energy
barrier that the reactants must climb before they can become products.
Knowing how the rate depends on temperature and on concentration is what
lets you run a reactor or keep food from spoiling.

## What is a rate law, and what is not?

**The rate of a reaction is the change in concentration of a reactant or a product per unit time.** In a closed system at constant volume it is defined so that

$$
v = \frac{1}{\nu_i}\frac{d[X_i]}{dt}
$$

**$\nu_i$ is the stoichiometric coefficient of species $X_i$ in the
balanced equation, negative for a reactant and positive for a product,
so $v$ always comes out positive.**

**The rate law says how $v$ depends on the concentrations, and its most common form is a power law:**

$$
v = k[A]^x[B]^y
$$

**$k$ is the rate constant, $x$ and $y$ are the partial orders of
reaction, and their sum is the overall order.** Here is the part that
trips people up: **the order of a reaction cannot be read off the
stoichiometric coefficients** unless the reaction is a single elementary
step. The decomposition $2\mathrm{N_2O_5} \rightarrow 4\mathrm{NO_2} + \mathrm{O_2}$ has a 2 in
front of its reactant, and it is first order.

**Orders are permitted to be zero, fractional, or even negative.** The pyrolysis of acetaldehyde to methane and carbon monoxide is three-halves order in acetaldehyde, and the conversion of ozone to oxygen in an excess of oxygen is second order in ozone and minus one in the oxygen.

## How do you find order from measured rates?

**The standard method is the method of initial rates.** You run a series of experiments at one temperature, change one concentration at a time, and measure how the rate responds.

**Here are data for the alkaline hydrolysis of ethyl acetate at 25 °C,
in which the ester reacts with hydroxide to give acetate and ethanol.**
It is first order in each reactant and second order overall:

| Run | $[\mathrm{CH_3COOC_2H_5}]$ (mol/L) | $[\mathrm{OH^-}]$ (mol/L) | Initial rate (mol/L/s) |
| --- | --- | --- | --- |
| 1 | 0.100 | 0.100 | $1.1 \times 10^{-3}$ |
| 2 | 0.200 | 0.100 | $2.2 \times 10^{-3}$ |
| 3 | 0.100 | 0.200 | $2.2 \times 10^{-3}$ |
| 4 | 0.200 | 0.200 | $4.4 \times 10^{-3}$ |

**Comparing runs 1 and 2, doubling the ester at constant hydroxide doubles the rate, so the order in ester is 1.** Runs 1 and 3 do the same for hydroxide. Run 4 confirms it: double both and the rate goes up fourfold.

**The rate constant then falls out of any run, and its units tell you the overall order:**

$$
k = \frac{1.1 \times 10^{-3}\ \text{mol/L/s}}{(0.100\ \text{mol/L})(0.100\ \text{mol/L})} = 0.11\ \text{L mol}^{-1}\text{s}^{-1}
$$

**The units are the check on everything.** A rate constant in
$\text{s}^{-1}$ belongs to a first-order reaction, one in
$\text{L mol}^{-1}\text{s}^{-1}$ to a second-order one, and one in
$\text{mol L}^{-1}\text{s}^{-1}$ to a zero-order one.

## What are the three integrated rate laws?

**A rate law in differential form has to be integrated before it can be compared with a concentration measured later.**

**A zero-order reaction runs at a rate set by something other than the concentration, such as a saturated enzyme or a catalytic surface.** A first-order reaction falls off exponentially, and for a second-order reaction the reciprocal of the concentration is linear in time:

$$
[A]_t = [A]_0 - kt \qquad \text{(zero order)}
$$

$$
\ln[A]_t = \ln[A]_0 - kt \qquad t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k} \qquad \text{(first order)}
$$

$$
\frac{1}{[A]_t} = \frac{1}{[A]_0} + kt \qquad \text{(second order)}
$$

**A first-order reaction is worth working in full.** Suppose its
half-life is 23.5 minutes. How long does it take until 90% of the
reactant has gone, which leaves 10%?

**The integrated law rearranged gives $\ln([A]_0/[A]_t) = kt$, and with $[A]_0/[A]_t = 10$:**

$$
t = \frac{\ln 10}{\ln 2} \times t_{1/2} = 3.322 \times 23.5\ \text{min} = 78.1\ \text{min}
$$

**One warning about these laws.** When a reactant is in great excess, or a catalyst sits at a fixed concentration, that concentration can be folded into the rate constant, and the reaction is called pseudo-first-order.

## What are the Arrhenius equation and the activation energy?

**The rate constant itself depends on temperature, and the dependence is
exponential.** Svante Arrhenius proposed the equation in 1889:

$$
k = A e^{-E_a/RT}
$$

**$A$ is the pre-exponential factor, $E_a$ is the activation energy in
J/mol, $R$ is the gas constant $8.314\ \text{J mol}^{-1}\text{K}^{-1}$,
and $T$ is the absolute temperature in kelvin.** The reading is clean:
$A$ counts the collisions per second with the right orientation, and
$e^{-E_a/RT}$ is the chance that any one of them carries enough energy
to clear the barrier.

**A catalyst works by lowering $E_a$, and it leaves the equilibrium alone.** The rule of thumb that falls out of the equation is that the rate roughly doubles or triples for every 10 °C of rise, for common values of $E_a$.

## How is activation energy read from data?

**Taking the logarithm and rearranging turns the equation into a straight line:**

$$
\ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right)
$$

**A plot of $\ln k$ against $1/T$ is a straight line with slope $-E_a/R$ and intercept $\ln A$.**

**Here are the numbers: a decomposition has
$k = 4.6 \times 10^{-4}\ \text{L mol}^{-1}\text{s}^{-1}$ at 300 K and
$k = 1.3 \times 10^{-3}\ \text{L mol}^{-1}\text{s}^{-1}$ at 320 K.** The
logarithm of their ratio gives $E_a$:

$$
E_a = \frac{R \ln(k_2/k_1)}{(1/T_1) - (1/T_2)} = \frac{8.314 \times 1.0389}{2.0833 \times 10^{-4}} = 4.15 \times 10^{4}\ \text{J/mol} = 41.5\ \text{kJ/mol}
$$

**The same data predicts the rate constant at a third temperature, 350 K:**

$$
\ln\frac{k_3}{k_2} = \frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_3}\right) = 4987 \times 2.6786 \times 10^{-4} = 1.336
$$

**$k_3 = 1.3 \times 10^{-3} \times e^{1.336} = 4.9 \times 10^{-3}\ \text{L mol}^{-1}\text{s}^{-1}$,
3.8 times the value at 320 K.**

## Your turn

**Why can the order of a reaction not be deduced from its balanced equation?** Because the equation states stoichiometry, and the order reflects the mechanism.

**A first-order reaction has $k = 2.5 \times 10^{-4}\ \text{s}^{-1}$. What is its half-life?** $t_{1/2} = 0.693/(2.5 \times 10^{-4}) = 2772\ \text{s}$, which is 46.2 minutes.

**The alkaline hydrolysis of ethyl acetate has
$k = 0.11\ \text{L mol}^{-1}\text{s}^{-1}$ at 25 °C. What is its rate
when the ester is at 0.300 M and the hydroxide at 0.200 M?**
$v = k[\text{ester}][\mathrm{OH^-}] = 0.11 \times 0.300 \times 0.200 = 6.6 \times 10^{-3}$
mol/L/s.

**What does a plot of $\ln k$ against $1/T$ look like, and what does the slope tell you?** A straight line, because the logarithm of the Arrhenius equation has that form, with slope $-E_a/R$.

**A catalyst lowers the activation energy from 60.0 kJ/mol to 45.0 kJ/mol at 500 K. How much faster is the reaction?** The factor is $e^{15{,}000/(8.314 \times 500)} = e^{3.608}$, so about 37 times faster.

## What to take away

A rate law says how the rate of a reaction depends on concentration, and its order has to be measured rather than assumed from the equation. The integrated forms give the concentration at any later time, and the Arrhenius equation gives the rate constant at any temperature. Together they let you predict how fast a reaction will be under conditions you have never run it in.
