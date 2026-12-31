---
title: "Gibbs Energy: Will It Happen?"
level: 5
subject: chemistry
unit: "D"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One number that says yes, no or it depends on the temperature. Learn to find it, to read its sign and to look for the temperature where the answer changes."
---
Why does an egg cook at 70 °C and not at 40? Why does limestone last for a million years on a mountain and break up in an oven? They are questions about whether, and not about how fast. In the 1870s, a quiet professor at Yale called Gibbs, who for nine years worked without pay, put heat and disorder into one equation. It is still the first thing that a chemist checks.

## What does the equation say?

Calculating the entropy of the whole universe is uncomfortable. Multiply $\Delta S_{\text{univ}}$ by $-T$ and everything is left in terms of the **system**:

$$
\Delta G = \Delta H - T\Delta S
$$

- $\Delta G < 0$: **spontaneous**.
- $\Delta G = 0$: **equilibrium**.
- $\Delta G > 0$: not spontaneous. The **reverse** is.

**Mind the units.** $\Delta H$ usually comes in **kJ** and $\Delta S$ in **J/K**. Divide the second by 1,000. More points are lost here than anywhere else in the subject.

**Spontaneous doesn't mean fast.** Diamond into graphite has $\Delta G = -2.9$ kJ/mol. Wait, if you like.

## What are the four cases?

| $\Delta H$ | $\Delta S$ | $\Delta G$ | Spontaneous | Example |
| --- | --- | --- | --- | --- |
| − | + | always − | at any $T$ | hydrogen peroxide breaks up |
| + | − | always + | never | ozone from oxygen |
| − | − | − if cold | at **low** $T$ | water freezes |
| + | + | − if hot | at **high** $T$ | ice melts, limestone breaks up |

![Four straight lines of delta G against temperature. Two never cross the axis, one rises and crosses it and another falls and crosses it. The crossing is marked as delta H over delta S.](/figures/gibbs-lines.svg)

$\Delta G$ against $T$ is a **straight line**: intercept $\Delta H$, slope $-\Delta S$. In the last two cases it crosses the axis at

$$
T = \frac{\Delta H}{\Delta S}
$$

## Worked problems

**Problem 1. Limestone.** $\Delta H = +178.5$ kJ, $\Delta S = +159.0$ J/K. At 25 °C: $\Delta G = 178.5 - 298 \times 0.159 = +131.1$ kJ: no. Temperature: $\frac{178{,}500}{159.0} = 1{,}123$ K, 850 °C. Lime kilns run at 900.

**Problem 2. From tables.** There are also **standard Gibbs energies of formation**, zero for elements.

$$
\Delta G^\circ = \sum n\,\Delta G_f^\circ(\text{products}) - \sum n\,\Delta G_f^\circ(\text{reactants})
$$

For $\mathrm{2\,NO(g) + O_2(g) \rightarrow 2\,NO_2(g)}$, with $+86.6$ and $+51.3$: $\Delta G^\circ = 102.6 - 173.2 = -70.6$ kJ. That's why colorless $\mathrm{NO}$ turns brown the moment it touches the air.

**Problem 3. Will it at 1,000 K?** For the same reaction $\Delta H = -114.2$ kJ and $\Delta S = -146.5$ J/K. $\Delta G = -114.2 + 146.5 = +32.3$. Not at 1,000 K. It stops at $\frac{114{,}200}{146.5} = 780$ K. In a hot engine $\mathrm{NO}$ is formed, and only outside does it become $\mathrm{NO_2}$. (We assume that $\Delta H$ and $\Delta S$ hardly change with $T$, which is nearly true.)

**Problem 4. Only with signs.** *A reaction is spontaneous at 50 °C and isn't at 300. What signs do $\Delta H$ and $\Delta S$ have?* It works cold: both **negative**.

**Problem 5. Coupling.** Copper from its oxide: $\mathrm{2\,CuO \rightarrow 2\,Cu + O_2}$, $\Delta G^\circ = +259$ kJ. No. But $\mathrm{C + O_2 \rightarrow CO_2}$ has $-394$. Add: $\mathrm{2\,CuO + C \rightarrow 2\,Cu + CO_2}$, $-135$ kJ. Now yes. Carbon pays the bill. The Bronze Age is founded on this sum, and so are your muscles, which pay with ATP.

## How is it related to equilibrium?

$$
\Delta G^\circ = -RT\ln K
$$

A very negative $\Delta G^\circ$ means a huge $K$: the reaction goes almost to the end. A positive one doesn't mean that nothing happens, but that it stops **early**.

**Example.** $\Delta G^\circ = -70.6$ kJ at 298 K: $\ln K = \frac{70{,}600}{2{,}476} = 28.5$, $K = 2.4 \times 10^{12}$. With $\Delta G^\circ = 0$, $K = 1$.

$\Delta G$ is also the **maximum useful work** you can get. In a battery it is the electrical energy.

## Your turn

**What does a negative ΔG mean?** That the reaction is spontaneous at that temperature and pressure, although it may be very slow.

**When is an endothermic reaction spontaneous?** When its entropy grows and the temperature is high enough for TΔS to exceed ΔH.

**How do you find the temperature at which a reaction becomes spontaneous?** Make ΔG equal to zero and divide ΔH by ΔS, both in the same units.

**Which unit mistake is the most common?** Using ΔH in kilojoules and ΔS in joules without converting one of them.

**If ΔG is positive, does nothing happen?** The reaction advances very little and stops near the reactants, because its equilibrium constant is less than one.

## What to take away

$\Delta G = \Delta H - T\Delta S$ decides: negative, it happens; zero, equilibrium; positive, the reverse. If $\Delta H$ and $\Delta S$ have different signs, the temperature doesn't matter. If they have the same, the answer changes at $T = \frac{\Delta H}{\Delta S}$: both negative, it works in the cold; both positive, in the heat. Use kelvins and the same energy unit. It says nothing about speed. And $\Delta G^\circ = -RT\ln K$ tells you how far it goes.
