---
topic: "chemistry-equilibrium-problems-from-start-to-finish"
---

### 1. Water gas

$\mathrm{CO + H_2O \rightleftharpoons CO_2 + H_2}$ has $K = 4.0$ at a certain temperature. You mix 1.0 mol of $\mathrm{CO}$ and 3.0 mol of steam in 10 L. How much hydrogen is there at the end? And what if there had been only 1.0 mol of steam?

<details>
<summary>Solution</summary>

The volume cancels. $\frac{x^2}{(1 - x)(3 - x)} = 4$: $3x^2 - 16x + 12 = 0$, $x = 0.90$ mol. With 1 and 1: $\frac{x}{1 - x} = 2$, $x = 0.67$.

</details>

### 2. From an analysis

0.50 mol of $\mathrm{SO_2}$ and 0.50 mol of $\mathrm{O_2}$ are in 5.0 L. In equilibrium, there's 0.40 mol of $\mathrm{SO_3}$. Find $K_c$ for $\mathrm{2\,SO_2 + O_2 \rightleftharpoons 2\,SO_3}$.

<details>
<summary>Solution</summary>

$\mathrm{SO_2}$: 0.10, $\mathrm{O_2}$: 0.30 mol. $K_c = \frac{0.080^2}{0.020^2 \times 0.060} = 267$.

</details>

### 3. From the total pressure

$\mathrm{N_2O_4}$ at 25 °C is put into an empty vessel at a pressure of 0.80 atm, and when it has settled, it shows 0.96 atm. a) Find $K_p$. b) What's $\alpha$ if the total pressure is raised to 5.0 atm?

<details>
<summary>Solution</summary>

a) $0.80 + x = 0.96$: $x = 0.16$. $K_p = \frac{0.32^2}{0.64} = 0.16$. b) $K_p = \frac{4\alpha^2}{1 - \alpha^2}P$: $\alpha = \sqrt{\frac{0.16}{20.16}} = 0.089$. Before, it was 0.20.

</details>

### 4. Add and wait

$\mathrm{H_2 + I_2 \rightleftharpoons 2\,HI}$, $K = 50$. In a 1.0 L vessel, there are 0.10 M of $\mathrm{H_2}$, 0.10 M of $\mathrm{I_2}$ and 0.707 M of $\mathrm{HI}$. a) Is it in equilibrium? b) You add 0.30 mol of $\mathrm{HI}$. Find the new concentrations.

<details>
<summary>Solution</summary>

a) $\frac{0.50}{0.010} = 50$. Yes. b) To the left: $\frac{1.007 - 2y}{0.10 + y} = 7.07$, $y = \frac{0.300}{9.07} = 0.0331$. $\mathrm{H_2}$ and $\mathrm{I_2}$ 0.133, $\mathrm{HI}$ 0.941 M.

</details>

### 5. Two constants, one unknown

At 1,000 K: $\mathrm{C(s) + CO_2 \rightleftharpoons 2\,CO}$ with $K_p = 1.9$ and $\mathrm{C(s) + H_2O \rightleftharpoons CO + H_2}$ with $K_p = 2.6$. a) Find $K_p$ for $\mathrm{CO + H_2O \rightleftharpoons CO_2 + H_2}$. b) Equal amounts of $\mathrm{CO}$ and steam react at this temperature without any carbon. What percentage is converted?

<details>
<summary>Solution</summary>

a) Second minus first: $\frac{2.6}{1.9} = 1.37$. b) $\frac{x}{1 - x} = \sqrt{1.37} = 1.17$, $x = 54\%$.

</details>

### 6. Ammonia, all in one

1.0 mol of $\mathrm{N_2}$ and 3.0 mol of $\mathrm{H_2}$ are kept at a **constant total pressure** of 200 atm and 400 °C, where $K_p = 1.6 \times 10^{-4}$ for $\mathrm{N_2 + 3\,H_2 \rightleftharpoons 2\,NH_3}$. a) Show that $\frac{2x(4 - 2x)}{(1 - x)^2} = \sqrt{27 K_p}\,P$. b) Solve it for $x$. c) What percentage of the gas is ammonia?

<details>
<summary>Solution</summary>

a) Total: $4 - 2x$. $K_p = \frac{(2x)^2(4 - 2x)^2}{(1 - x)(3 - 3x)^3P^2} = \frac{(2x)^2(4 - 2x)^2}{27(1 - x)^4P^2}$. Take the root. b) $\sqrt{27 \times 1.6 \times 10^{-4}} \times 200 = 13.1$. $8x - 4x^2 = 13.1(1 - x)^2$. With $u = 1 - x$: $8x - 4x^2 = 4 - 4u^2$, so $u^2 = \frac{4}{17.1}$, $u = 0.483$, $x = 0.517$. c) $\frac{1.03}{2.97} = 35\%$. A cubic mess became a simple square with one good idea.

</details>
