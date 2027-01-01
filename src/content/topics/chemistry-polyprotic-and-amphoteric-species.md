---
title: "Polyprotic and Amphoteric Species"
level: 5
subject: chemistry
unit: "G"
order: 6
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some acids have two or three protons to give, and they give them one at a time. In between are particles that can go either way, and they have a pH of their own."
---
You boil a dozen eggs that were laid this morning, and you can't peel them. Half of the white comes off with the shell. Take eggs that have been in the fridge for two weeks, and the shell slides off like a coat. Why? A fresh egg is full of dissolved carbon dioxide. Day after day, it leaks out through the tiny pores. Inside, the carbonic acid gives up its first proton, then the second, and the white of the egg goes from a pH of 7.6 to 9.2. At that pH, it no longer sticks to the skin under the shell.

## One proton at a time

Phosphoric acid has three. Each has its own constant:

$$
\mathrm{H_3PO_4 \rightleftharpoons H^{+} + H_2PO_4^{-}} \qquad K_1 = 7.1 \times 10^{-3}
$$

$$
\mathrm{H_2PO_4^{-} \rightleftharpoons H^{+} + HPO_4^{2-}} \qquad K_2 = 6.3 \times 10^{-8}
$$

$$
\mathrm{HPO_4^{2-} \rightleftharpoons H^{+} + PO_4^{3-}} \qquad K_3 = 4.5 \times 10^{-13}
$$

Each is about 100,000 times smaller than the one before. That's no surprise. It's harder to take a positive proton away from something that's already negative. And this is a gift for your calculations: **only the first step counts for the pH**.

**Example 1.** 0.10 M $\mathrm{H_3PO_4}$. $\frac{x^2}{0.10 - x} = 7.1 \times 10^{-3}$: $x = 0.023$, pH **1.6**. And the others? $[\mathrm{HPO_4^{2-}}] = \frac{K_2[\mathrm{H_2PO_4^{-}}]}{[\mathrm{H^{+}}]} = K_2 = 6.3 \times 10^{-8}$ M, because the two in the fraction are equal. The second proton really adds nothing.

**The exception: sulfuric acid.** The first proton goes completely, and the second with $K_2 = 0.012$. That's a lot. For 0.10 M: $\frac{(0.10 + x)x}{0.10 - x} = 0.012$, $x = 0.0098$. $[\mathrm{H^{+}}] = 0.110$, pH 0.96. If you count both protons as free, you get 0.70, and that's wrong. In very dilute solutions, it's nearly right.

![A graph with the pH from 0 to 14 and four hills for the four forms of phosphoric acid. They cross at 2.1, 7.2 and 12.3.](/figures/phosphate-bands.svg)

## Who's there at which pH?

Look at the picture. Where $pH = pK_1$, the first two forms are equal. Below it, the one with more protons wins, and above it, the one with fewer. In your blood, at 7.4, there are $\mathrm{H_2PO_4^{-}}$ and $\mathrm{HPO_4^{2-}}$: $\frac{[\mathrm{HPO_4^{2-}}]}{[\mathrm{H_2PO_4^{-}}]} = 10^{7.4 - 7.2} = 1.6$. There's practically no $\mathrm{H_3PO_4}$ and no $\mathrm{PO_4^{3-}}$, whatever a label might say.

## Species that can do both

$\mathrm{H_2PO_4^{-}}$ can give a proton and take one. So can $\mathrm{HCO_3^{-}}$ and water. They're **amphoteric**. What's the pH if you dissolve $\mathrm{NaHCO_3}$? Two reactions compete. Written out, nearly everything cancels, and you're left with something very simple:

**Example 2.** Carbonic acid has $K_1 = 4.3 \times 10^{-7}$ and $K_2 = 4.7 \times 10^{-11}$. $\mathrm{NaHCO_3}$: $\frac{6.37 + 10.33}{2} = 8.35$. The concentration isn't in it! One spoonful or ten, the pH is the same. That's why baking soda is so gentle. You can't overdo it.

For phosphates, take the two constants that **touch** the ion. $\mathrm{NaH_2PO_4}$: $\frac{2.15 + 7.20}{2} = 4.7$, acidic. $\mathrm{Na_2HPO_4}$: $\frac{7.20 + 12.35}{2} = 9.8$, basic.

**The last one**, $\mathrm{CO_3^{2-}}$, is a simple weak base, with $K_b = \frac{K_w}{K_2} = 2.1 \times 10^{-4}$. Always use the constant of the step that it goes **back** to. 0.10 M: $[\mathrm{OH^{-}}] = 4.5 \times 10^{-3}$, pH 11.7.

## Two steps in a titration

Titrate $\mathrm{Na_2CO_3}$ with $\mathrm{HCl}$. First, all of it becomes $\mathrm{HCO_3^{-}}$, with a jump around 8.3, where phenolphthalein loses its pink. Then comes as much acid again, until all of it is $\mathrm{H_2CO_3}$, with a jump around 4, where methyl orange turns. If you need **more** for the second part than for the first, there was bicarbonate in it from the start.

**Example 3.** A sample takes 12.0 mL of 0.100 M $\mathrm{HCl}$ up to the first jump and 20.0 mL more up to the second. Carbonate: 1.20 mmol. Of the 2.00 mmol of bicarbonate in the second part, 1.20 came from that. So 0.80 mmol were there at the start.

![A titration curve of sodium carbonate with two steps, at pH 8.3 and at pH 4, with the two volumes marked below.](/figures/carbonate-titration.svg)

## Metals can do it too

$\mathrm{Al(OH)_3}$ is a base, $\mathrm{Al(OH)_3 + 3\,H^{+} \rightarrow Al^{3+} + 3\,H_2O}$, and an acid, $\mathrm{Al(OH)_3 + OH^{-} \rightarrow [Al(OH)_4]^{-}}$. It's only solid between about pH 4 and 10. Zinc does the same. In factories, that's how aluminum oxide is separated from the iron in the ore. The one dissolves in strong base, and the other doesn't.

Amino acids are the best-known ones of all. Glycine has $pK_1 = 2.35$ and $pK_2 = 9.78$. At $\frac{2.35 + 9.78}{2} = 6.1$, its plus and its minus are equal, and it doesn't move in an electric field.

## Your turn

**Why's the second constant of an acid always smaller than the first?** The proton has to leave a particle that's already negative.

**How do you find the pH of a polyprotic weak acid?** With the first constant only. The other steps hardly add anything.

**What does amphoteric mean?** It can act as an acid and as a base.

**What's the pH of a solution of $\mathrm{NaHCO_3}$?** About 8.35, the average of the two $pK$, and it hardly depends on the concentration.

**Which $K_a$ do you need for the $K_b$ of $\mathrm{CO_3^{2-}}$?** The second one of carbonic acid, because $\mathrm{CO_3^{2-}}$ goes back to $\mathrm{HCO_3^{-}}$.

## What to take away

Polyprotic acids give their protons one by one, each about 100,000 times less willingly. For the pH of the acid, use only $K_1$, except with sulfuric acid. An ion in the middle has $\text{pH} \approx \frac{pK_1 + pK_2}{2}$, and the last ion is a base with $\frac{K_w}{K_{\text{last}}}$. At $pH = pK$, two neighbors are equal.
