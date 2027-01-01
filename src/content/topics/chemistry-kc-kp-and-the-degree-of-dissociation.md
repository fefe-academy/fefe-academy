---
title: "Kc, Kp and the Degree of Dissociation"
level: 5
subject: chemistry
unit: "F"
order: 3
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "One table with three rows solves almost every equilibrium problem. Fill it in with moles, with x or with alpha, and pass from concentrations to pressures and back."
---
Put a brown gas in a sealed glass bulb and drop it in ice: it turns almost colorless. Put it in hot water: dark brown again. You can go back and forth all afternoon. Inside, molecules are joining in pairs and splitting without ever stopping, and at each temperature they settle on a different share. How large each share is, you can work out with a table that takes up four lines of your notebook.

## Which constants are there?

For $aA + bB \rightleftharpoons cC + dD$, all gases:

$$
K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b} \qquad K_p = \frac{P_C^c\,P_D^d}{P_A^a\,P_B^b}
$$

$$
K_p = K_c(RT)^{\Delta n}
$$

Pure solids and liquids **don't appear**. The constants depend **only on the temperature**.

**Which way does it go?** Put the concentrations you have in the same expression: that is $Q$. If $Q < K$, it goes toward the products. If $Q > K$, toward the reactants.

## What is the table?

Always **initial, change, equilibrium**. The change follows the coefficients.

**Problem 1.** 1.00 mol of $\mathrm{H_2}$ and 1.00 of $\mathrm{I_2}$ are heated in 10.0 L at 448 °C. $K_c = 50.0$. Find the concentrations at equilibrium.

| | $\mathrm{H_2}$ | $\mathrm{I_2}$ | 2 $\mathrm{HI}$ |
| --- | --- | --- | --- |
| initial | 1.00 | 1.00 | 0 |
| change | $-x$ | $-x$ | $+2x$ |
| equilibrium | $1 - x$ | $1 - x$ | $2x$ |

The volume cancels, because $\Delta n = 0$: $\frac{(2x)^2}{(1 - x)^2} = 50$. It's a perfect square: $\frac{2x}{1 - x} = 7.07$, $x = 0.780$. $[\text{HI}] = 0.156$, $[\text{H}_2] = [\text{I}_2] = 0.0220$ mol/L.

## What is the degree of dissociation?

$\alpha$ is the **fraction** of the molecules that have broken up. From $n_0$ moles, $n_0\alpha$ react.

$$
\alpha = \frac{\text{moles dissociated}}{\text{initial moles}}
$$

For $\mathrm{N_2O_4(g) \rightleftharpoons 2\,NO_2(g)}$:

| | $\mathrm{N_2O_4}$ | 2 $\mathrm{NO_2}$ | total |
| --- | --- | --- | --- |
| initial | $n_0$ | 0 | $n_0$ |
| equilibrium | $n_0(1 - \alpha)$ | $2n_0\alpha$ | $n_0(1 + \alpha)$ |

$$
K_c = \frac{4n_0\alpha^2}{V(1 - \alpha)} \qquad K_p = \frac{4\alpha^2P}{1 - \alpha^2}
$$

**Problem 2.** 0.500 mol of $\mathrm{N_2O_4}$ are put into 5.00 L at 60 °C, and 53% breaks up. Find $K_c$, $K_p$ and the total pressure.

$\mathrm{N_2O_4}$: 0.235 mol. $\mathrm{NO_2}$: 0.530. $K_c = \frac{(0.106)^2}{0.0470} = 0.239$. $K_p = 0.239 \times 0.082 \times 333 = 6.53$. $P = \frac{0.765 \times 0.082 \times 333}{5.00} = 4.18$ atm.

**Problem 3. Backward, with the pressure.** $\mathrm{PCl_5(g) \rightleftharpoons PCl_3(g) + Cl_2(g)}$, $K_p = 1.78$ at 250 °C. Find $\alpha$ at 1.00 atm and at 5.00.

Total moles $n_0(1 + \alpha)$. $P_{\text{PCl}_3} = P_{\text{Cl}_2} = \frac{\alpha}{1 + \alpha}P$, $P_{\text{PCl}_5} = \frac{1 - \alpha}{1 + \alpha}P$.

$$
K_p = \frac{\alpha^2P}{1 - \alpha^2} \quad \Rightarrow \quad \alpha = \sqrt{\frac{K_p}{K_p + P}}
$$

At 1 atm: 0.800. At 5 atm: 0.512. With pressure, less breaks up: it is Le Chatelier in numbers.

**Problem 4. With a solid.** $\mathrm{NH_4HS(s) \rightleftharpoons NH_3(g) + H_2S(g)}$, $K_p = 0.108$ at 25 °C. Only the gases count: $P \cdot P = 0.108$, $P = 0.329$ each. Total 0.657 atm. And if there was already $\mathrm{NH_3}$ at 0.500 atm? $(0.5 + x)x = 0.108$: $x = 0.163$. Less forms.

**Problem 5. Something added.** To the equilibrium of problem 1 you add 0.50 mol of $\mathrm{H_2}$. Now: $\mathrm{H_2}$ 0.720, $\mathrm{I_2}$ 0.220, $\mathrm{HI}$ 1.56. $Q = \frac{1.56^2}{0.720 \times 0.220} = 15.4 < 50$: to the right. $\frac{(1.56 + 2x)^2}{(0.720 - x)(0.220 - x)} = 50$. Expanding: $46x^2 - 53.24x + 5.49 = 0$. $x = 0.114$ or $1.04$. The second is impossible, since you'd have less than nothing. $\mathrm{HI}$: 1.79 mol.

### Can the density tell you α?

It can. When a gas breaks up, the mass is the same and there are more molecules, so the **average molar mass** falls: $\bar{M} = \frac{M}{1 + \alpha}$. Weigh one liter and you have $\alpha$ without touching anything. $\mathrm{N_2O_4}$ (92) with $\bar{M} = 60.1$: $\alpha = 0.53$.

## Your turn

**What are the three rows of the equilibrium table?** The initial amounts, the change, which follows the coefficients, and the amounts at equilibrium.

**What does the degree of dissociation tell you?** The fraction of the initial molecules that have broken up when equilibrium is reached.

**When are Kc and Kp equal?** When there are the same moles of gas on both sides, because then Δn is zero.

**How do you know which way a mixture will go?** Calculate Q with its concentrations. If Q is less than K, more products form; if it is greater, more reactants.

**Why don't solids appear in the constant?** Their concentration doesn't change while some of the solid is left, so it is already included in the constant.

## What to take away

Write initial, change and equilibrium in moles, divide by the volume or turn them into partial pressures, and put them in $K$. With $\alpha$, $n_0\alpha$ moles break up, and the total changes with them. $K_p = K_c(RT)^{\Delta n}$. Compare $Q$ with $K$ to know the direction. Discard roots that give negative amounts, and check at the end that $K$ comes out right.
