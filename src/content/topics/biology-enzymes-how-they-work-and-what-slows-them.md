---
title: "Enzymes: How They Work and What Slows Them"
level: 5
subject: biology
unit: "C"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Without them, digesting lunch would take you fifty years. Learn how they hurry things up, how to read their graph and how a poison or a medicine jams them."
---
Hydrogen peroxide falls apart by itself, slowly. A bottle lasts for months. Put a piece of raw liver in it and it erupts like a volcano. In the liver there's an enzyme, catalase, and a single molecule of it breaks up millions of others every second. It isn't used up or tired. When it's finished, it's just as it was, waiting for the next one.

## What does an enzyme do?

It's a biological **catalyst**: it speeds up a reaction by lowering its **activation energy**. It doesn't change $\Delta G$ or where the equilibrium is. It only gets there sooner.

![Two energy curves for the same reaction, one with a high hill and another, with an enzyme, with a low one. They begin and end at the same heights.](/figures/enzyme-energy.svg)

$$
\frac{k_{\text{cat}}}{k} = e^{(E_a - E_a')/RT}
$$

**Problem 1.** Hydrogen peroxide: 75 kJ/mol by itself, 23 with catalase. At 37 °C: $e^{52{,}000/2{,}577} = 6 \times 10^8$.

## How does it do it?

The **substrate** fits into a hollow, the **active site**: a few amino acids, that may be far apart in the chain and that folding brings together.

$$
\text{E} + \text{S} \rightleftharpoons \text{ES} \to \text{E} + \text{P}
$$

- **Lock and key** (Fischer, 1894): it fits exactly.
- **Induced fit** (Koshland, 1958): the enzyme closes around it, like a glove around a hand.

That explains why they're so **specific**.

**Many need help.** The protein part is the **apoenzyme**, and the helper the **cofactor**. Together, the **holoenzyme**. If the helper is a metal: $\mathrm{Zn^{2+}}$, $\mathrm{Mg^{2+}}$. If it's an organic molecule: **coenzyme**, such as $\mathrm{NAD^{+}}$ or coenzyme A. If it's stuck on for good: **prosthetic group**, like the heme.

**Classes**, by what they do: oxidoreductases, transferases, hydrolases, lyases, isomerases, ligases (and translocases). Their names end in **-ase**.

## What does the speed depend on?

**Temperature.** It doubles for every 10 °C or so, up to an optimum, and then falls suddenly: it unfolds. In you, about 37 °C. In a bacterium from a hot spring, 75.

**pH.** Each has its own: pepsin 2, trypsin 8.

**Substrate.** With little, doubling it doubles the speed. With a lot, all the enzymes are busy: **saturation**. It's a line at a supermarket with five cashiers. From a certain number of customers, it makes no difference how many more come.

$$
v = \frac{V_{\max}[S]}{K_M + [S]}
$$

If $[S] = K_M$, $v = \frac{V_{\max}}{2}$. **$K_M$ small: high affinity.**

**Problem 2.** $V_{\max} = 120$ and $K_M = 2.0$ mM. With 6.0 mM, $v = \frac{720}{8} = 90$. For 95% of the maximum, $[S] = 19K_M = 38$ mM.

**Your liver and your brain.** The brain's hexokinase has $K_M = 0.05$ mM: it takes glucose even when there's hardly any. The liver's glucokinase, 10 mM: it only works after a meal. First the brain eats, and if there's any left, it's put away.

## How are they slowed?

| Inhibitor | Where | $V_{\max}$ | $K_M$ | Fixed with more substrate? |
| --- | --- | --- | --- | --- |
| **competitive** | in the active site, looks like the substrate | same | **up** | **yes** |
| **noncompetitive** | elsewhere | **down** | same | no |
| **irreversible** (poison) | forever | down | same | no |

![Speed against substrate for an enzyme alone, with a competitive inhibitor, which reaches the same maximum later, and with a noncompetitive one, which flattens out lower down.](/figures/inhibition.svg)

$$
v = \frac{V_{\max}[S]}{K_M\left(1 + \frac{[I]}{K_i}\right) + [S]}
$$

**Medicines** are often this. Statins compete in making cholesterol. Penicillin blocks forever the enzyme that builds bacterial walls. Aspirin, the one for pain. Someone who has drunk methanol is given **ethanol**: it competes for the same enzyme, and the poison isn't formed. Nerve gas and some insecticides block the one that switches off nerves.

**To read it as a straight line** (Lineweaver–Burk): $\frac{1}{v} = \frac{K_M}{V_{\max}} \cdot \frac{1}{[S]} + \frac{1}{V_{\max}}$.

## The cell's thermostat

**Allosteric** enzymes have another door. If a molecule comes in there, they change shape: more or less active. Their curve is S-shaped.

**Feedback inhibition.** The final product of a chain of reactions switches off the first enzyme. When there's enough, it stops. Nothing is wasted.

Others are made asleep and woken up by being cut: **zymogens**. Pepsinogen, so as not to digest the stomach that makes it.

## Your turn

**What does an enzyme change, and what doesn't it change?** It lowers the activation energy, so the reaction goes faster. It doesn't change the energy released or the equilibrium.

**What is the active site?** The hollow of the enzyme where the substrate fits and where the reaction takes place.

**What does a small K_M mean?** That the enzyme works at half speed with very little substrate, so it has a high affinity for it.

**How do you tell a competitive inhibitor from a noncompetitive one?** With plenty of substrate, a competitive one loses its effect and the maximum speed is recovered. With the other it isn't.

**Why does an enzyme stop working at 80 °C?** It unfolds and loses the shape of its active site, so the substrate no longer fits.

## What to take away

Enzymes are catalysts, nearly all of them proteins, that lower the activation energy. The substrate fits in the active site, often with the help of a cofactor. The speed rises with the substrate up to $V_{\max}$, and $K_M$ is the concentration that gives half of it. There's an optimum temperature and pH. A competitive inhibitor raises $K_M$ and a noncompetitive one lowers $V_{\max}$. With allosteric enzymes and feedback, the cell makes only what it needs.
