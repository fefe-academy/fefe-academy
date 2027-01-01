---
title: "Kinetics Problems from Start to Finish"
level: 5
subject: chemistry
unit: "E"
order: 8
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A table with times and concentrations hides the order, the constant and the activation energy. Here's how to get all three out, and how to check them."
---
A driver has caused an accident at 9 in the evening and has run away. At 2 in the morning, the police find them at home, and a doctor takes a blood sample. By now there's only 0.45 g/L of alcohol in it. The driver says that it was just two beers. How much was there at nine? That isn't a question of opinion. The liver breaks down alcohol at a steady 0.15 g/L every hour, no matter how much there is. Five hours back, and the answer stands in the file: 1.20.

## Three orders, three shapes

| Order | Rate law | Concentration over time | Straight line with | Half-life |
|---|---|---|---|---|
| 0 | $v = k$ | $[A] = [A]_0 - kt$ | $[A]$ | $\frac{[A]_0}{2k}$, gets shorter |
| 1 | $v = k[A]$ | $\ln[A] = \ln[A]_0 - kt$ | $\ln[A]$ | $\frac{\ln 2}{k}$, constant |
| 2 | $v = k[A]^2$ | $\frac{1}{[A]} = \frac{1}{[A]_0} + kt$ | $\frac{1}{[A]}$ | $\frac{1}{k[A]_0}$, gets longer |

Alcohol is order **zero**: the enzyme is working at full speed, and more alcohol doesn't make it faster. Most medicines are order **one**: a constant fraction goes every hour.

![Three graphs of the concentration against time for orders zero, one and two, and below each the plot that turns it into a straight line.](/figures/three-orders.svg)

## Method 1: initial rates

You run the reaction several times and change only **one** concentration at a time.

**Example 1.** $\mathrm{A + B \rightarrow C}$:

| Run | $[A]$ (M) | $[B]$ (M) | $v_0$ (M/s) |
|---|---|---|---|
| 1 | 0.10 | 0.10 | $2.0 \times 10^{-4}$ |
| 2 | 0.20 | 0.10 | $8.0 \times 10^{-4}$ |
| 3 | 0.20 | 0.30 | $2.4 \times 10^{-3}$ |

- 1 → 2: A doubles, and the rate is 4 times as large. $2^a = 4$: $a = 2$.
- 2 → 3: B triples, and the rate triples: $b = 1$.
- $v = k[A]^2[B]$, $k = \frac{2.0 \times 10^{-4}}{0.10^2 \times 0.10} = 0.20\ \text{M}^{-2}\,\text{s}^{-1}$.

If the numbers aren't so friendly, use logarithms: $a = \frac{\ln(v_2/v_1)}{\ln(c_2/c_1)}$. And always find $k$ from **every** run. If it isn't the same in all of them, the orders are wrong.

## Method 2: one run, many times

**Example 2.** A substance decomposes:

| $t$ (min) | 0 | 10 | 20 | 30 | 40 |
|---|---|---|---|---|---|
| $[A]$ (M) | 0.800 | 0.566 | 0.400 | 0.283 | 0.200 |

Before you plot anything, look for half-lives. From 0.800 to 0.400 takes 20 minutes, and from 0.400 to 0.200 again 20. It's constant: **first order**. $k = \frac{0.693}{20} = 0.0347$ min⁻¹.

When's 1% left? $t = \frac{\ln 100}{0.0347} = 133$ min. And check a point: $0.800\,e^{-0.0347 \times 30} = 0.283$.

If the second half-life had been 40 minutes, it'd be second order, and with 10 minutes, order zero. That's the quickest test there is.

## The units tell you the order

$v$ is always in M/s. So $k$ has: order 0, M/s; order 1, 1/s; order 2, 1/(M·s). If a problem gives you $k = 0.035\ \text{M}^{-1}\,\text{s}^{-1}$, it has already told you the order. And if you calculate a $k$, write its units down every time. They're the cheapest check there is, because a wrong exponent shows up there at once.

## Method 3: two temperatures

$$
k = A\,e^{-E_a/RT} \quad\Rightarrow\quad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)
$$

**Example 3.** The reaction from before has a half-life of 20 min at 300 K and 5.0 min at 320 K. So $k$ is 4 times as large.

$$
E_a = \frac{8.31 \times \ln 4}{\frac{1}{300} - \frac{1}{320}} = 55{,}300 \text{ J/mol}
$$

55 kJ/mol, an ordinary value. If you ever get 5 or 5,000, look for a mistake. It's usually degrees Celsius in place of kelvins, or the minus sign between the two fractions the wrong way around.

![A graph of the logarithm of k against one over the temperature. The points lie on a straight line that falls, and its slope is marked as minus the activation energy over R.](/figures/arrhenius-line.svg)

Now you can turn the question around, as an engineer would.

**At what temperature is it over in 10 minutes to 99%?** You need $k = \frac{\ln 100}{10} = 0.461$, which is 13.3 times the one at 300 K. $\frac{1}{T} = \frac{1}{300} - \frac{8.31 \times \ln 13.3}{55{,}300}$, so $T = 340$ K.

## Your turn

**The half-life of a reaction is always the same. What's its order?** First order.

**You double a concentration, and the rate becomes eight times as large. What's the order in that substance?** Three, since $2^3 = 8$.

**What do you plot for a second-order reaction to get a straight line?** $\frac{1}{[A]}$ against time.

**What are the units of $k$ for a first-order reaction?** One over time, such as 1/s.

**Why do you calculate $k$ from every run?** To check the orders. If they're right, $k$ comes out the same each time.

## What to take away

With initial rates, change one concentration at a time and compare. With one run, look at the half-lives: shorter for order zero, constant for one, longer for two. First order means $\ln\frac{[A]_0}{[A]} = kt$. From $k$ at two temperatures you get the activation energy. The units of $k$ give away the order.
