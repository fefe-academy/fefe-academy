---
title: "Enzyme Kinetics: The Michaelis–Menten Curve"
level: 5
subject: biology
unit: "C"
order: 7
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "A Canadian doctor crosses the ocean to work in Berlin for free, and finds the equation that every drug company uses today. Learn what Vmax and Km tell you about an enzyme."
---
Maud Menten was one of the first women in Canada to become a doctor. In 1912, she got on a ship, a few months after the *Titanic* had gone down, and sailed to Berlin. At home, women weren't allowed to do research at the universities. Leonor Michaelis had a tiny lab in a hospital there, no money, and a good idea. Together, they watched sucrose being split. How do you do that when you can't see anything? With polarized light: sucrose turns it to the right, and the mixture that comes out turns it to the left. In 1913, they published a curve with an equation. More than a hundred years later, hardly any drug gets approved without it.

## The checkout line

Imagine a supermarket with four checkouts. If few customers come, each is served at once: twice as many customers, twice as many receipts. If the store's full, all four cashiers are working nonstop. Now it makes no difference how long the lines are. That's an enzyme.

![A curve of rate against substrate, steep at first and then leveling off toward a dashed line Vmax. At half of Vmax, a dashed line goes down to Km.](/figures/mm-curve.svg)

$$
\text{E} + \text{S} \rightleftharpoons \text{ES} \rightarrow \text{E} + \text{P}
$$

Put in $[\text{S}] = K_m$, and you get exactly $V_{\max}/2$. So **K_m** is the concentration at which half of the enzymes are busy.

- **Small K_m:** grabs its substrate even if there's hardly any. High **affinity**.
- **Large K_m:** only gets going when there's a lot of it.

**Example 1. Put numbers in.** $V_{\max} = 120$ µmol/min, $K_m = 2.0$ mM.

| [S] (mM) | 0.5 | 2.0 | 6.0 | 18 | 198 |
| --- | --- | --- | --- | --- | --- |
| $v$ | 24 | 60 | 90 | 108 | 118.8 |

From 50% to 90% takes nine times as much substrate. To 100%, you never get.

## Two sugar workers in you

**Hexokinase** is in your brain: $K_m = 0.05$ mM. **Glucokinase** is in your liver: $K_m = 8$ mM. Both of them do the same thing, put a phosphate on glucose. In your blood, there are 5 mM, and after dinner 10.

**Example 2.** Brain: $5/5.05 = 99\%$ busy, after dinner 99.5%. It doesn't notice anything and always gets its share. Liver: $5/13 = 38\%$, after dinner $10/18 = 56\%$. It only really works when there's something left over, and stores it. Two K_m values are enough to send the sugar where it's needed. Nobody has to give any orders.

## How fast is one enzyme?

| Enzyme | $k_{\text{cat}}$ (1/s) |
| --- | --- |
| catalase | 10,000,000 |
| carbonic anhydrase | 600,000 |
| lactate dehydrogenase | 1,000 |
| DNA polymerase | 1,000 |
| rubisco | 3 |

**Example 3.** 2.0 nmol of an enzyme convert 120 µmol per minute at most: $120{,}000/2.0 = 60{,}000$ per minute, $1{,}000$ per second.

## A curve turned into a line

You can't really see from a curve where it's heading. In 1934, Hans Lineweaver and Dean Burk turned the equation upside down:

$$
\frac1v = \frac{K_m}{V_{\max}}\cdot\frac{1}{[\text{S}]} + \frac{1}{V_{\max}}
$$

[[lb-line|A straight line of 1/v against 1/[S]. It crosses the vertical axis at 1/Vmax and the horizontal axis at minus 1/Km.]]

It's a line with slope $K_m/V_{\max}$. Where it cuts the $y$-axis, you find $1/V_{\max}$.

**Example 4.** Measured: $[\text{S}] = 1.0$ mM: $v = 20$; $[\text{S}] = 4.0$: $v = 50$. Upside down: (1.0 | 0.050) and (0.25 | 0.020). Slope: $0.030/0.75 = 0.040$. $y$-axis: $0.050 - 0.040 = 0.010$, so $V_{\max} = 100$ and $K_m = 0.040\cdot100 = 4.0$ mM.

**What else counts?** With more enzyme, $V_{\max}$ rises in proportion, and K_m stays. More checkouts, but each cashier's just as fast. Temperature and pH shift both. And don't forget to measure right at the beginning: later on, the substrate runs low, and the product gets in the way.

**Where are the limits of this?** The equation assumes that hardly any product is there yet, that there's much more substrate than enzyme, and that there's only one substrate. Real enzymes often have two, and in the crowded cell, there are all kinds of things in the way. Still, it's astonishing how well the curve fits. Michaelis and Menten themselves started with the data, not with the theory: they drew the curve, looked for the simplest idea that could explain it, and then checked it against new measurements. That's how you build a model. And you can use it outside of biology, too: for taxis in a city, for a fox who catches mice, or for the checkout line that we started with.

## Your turn

**Why does the curve level off?** At high concentrations, all of the enzymes are busy, and more substrate just has to wait.

**What does K_m mean?** The substrate concentration at which the rate is half of V_max.

**What does a small K_m tell you?** That the enzyme binds its substrate strongly and works well even at low concentrations.

**What's the turnover number?** How many substrate molecules one enzyme molecule converts per second at full speed.

**What happens to V_max if you double the enzyme?** It doubles, while K_m stays the same.

## What to take away

Vmax tells you how many cashiers there are and how fast they work, and Km how long the line has to be before they wake up.
