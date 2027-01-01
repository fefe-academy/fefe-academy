---
topic: "biology-enzyme-kinetics-the-michaelismenten-curve"
---

### 1. Read it from the formula

$V_{\max} = 80$ µmol/min, $K_m = 5.0$ mM. (a) $v$ at 5.0 mM? (b) At 15 mM? (c) At what [S] is $v = 72$?

<details>
<summary>Solution</summary>

(a) 40. (b) 60. (c) 90%: $[\text{S}] = 9K_m = 45$ mM.

</details>

### 2. Which enzyme gets it?

Two enzymes share a substrate at 0.10 mM. A: $V_{\max} = 10$, $K_m = 0.02$ mM. B: $V_{\max} = 100$, $K_m = 2.0$ mM. (a) How fast is each? (b) At what concentration are they equally fast? (c) At 10 mM?

<details>
<summary>Solution</summary>

(a) A: 8.3. B: 4.8. (b) $\frac{10}{0.02+S} = \frac{100}{2.0+S}$: $2.0 + S = 0.2 + 10S$, $S = 0.20$ mM. (c) A: 10, B: 83.

</details>

### 3. From the measurements

[S] in mM: 1.0; 2.0; 5.0. $v$: 15; 24; 37.5. Find $V_{\max}$ and K_m with the first and the last value, and check with the middle one.

<details>
<summary>Solution</summary>

$1/v$: 0.0667 and 0.02667 at $1/[\text{S}]$ 1.0 and 0.20. Slope 0.050, $y$-axis 0.0167: $V_{\max} = 60$, $K_m = 3.0$ mM. Check: $60\cdot2/5 = 24$. ✓

</details>

### 4. How much enzyme is in the soap?

A detergent enzyme (30,000 g/mol) has $k_{\text{cat}} = 400$ 1/s. In the wash (15 L), there are 8.0 mg of it. (a) How many µmol? (b) What's $V_{\max}$ in µmol per minute? (c) The stains have 0.10 mM of peptide bonds that it can reach, and $K_m = 1.0$ mM. How fast is it at the beginning? (d) How long would it take at this rate to split all of them? (e) Why does it take longer in reality?

<details>
<summary>Solution</summary>

(a) 0.267 µmol. (b) $0.267\cdot400\cdot60 = 6{,}400$ µmol/min. (c) $6{,}400\cdot0.1/1.1 = 582$ µmol/min. (d) 1,500 µmol: 2.6 min. (e) As the substrate decreases, it gets slower and slower, and in cold water, $k_{\text{cat}}$ is smaller.

</details>

### 5. A glass of wine

Alcohol dehydrogenase in the liver: $K_m = 1.0$ mM for ethanol, $V_{\max} = 150$ mmol per hour for the whole liver. A glass of wine has 12 g ($M = 46$), and the person has 40 L of body water. (a) What's the concentration in the body? (b) How fast is the enzyme? (c) After three glasses, how much faster does it break it down? (d) Show that the level falls in a straight line for a long time. By how much per hour? (e) How long does it take for three glasses until it's at 1 mM? (f) Does coffee help?

<details>
<summary>Solution</summary>

(a) $0.261/40 = 6.5$ mM. (b) $150\cdot6.5/7.5 = 130$ mmol/h. (c) 19.6 mM: 143 mmol/h, only 10% faster. (d) As long as [S] is much larger than K_m, $v \approx V_{\max}$: about $150/40 = 3.6$ mM per hour (a bit less than 3.75). (e) $(19.6-1)/3.6 \approx 5.2$ h. (f) No. The enzyme's already working as fast as it can. Coffee only gives you a wide-awake drunk.

</details>

### 6. A lab notebook with a mistake

A student measures: [S] = 2.0: $v = 40$; 4.0: 60; 8.0: 80; 16: 96; 32: 88. (a) Use the first two values to find $V_{\max}$ and K_m. (b) Check the third and the fourth. (c) What should have come at 32? (d) She repeats it: 88 again. So it isn't an error. What could be going on? (e) At very high [S], a second substrate sits down in the active site: $v = V_{\max}S/(K_m + S + S^2/K_i)$. Work out $K_i$ from the last value. (f) Is the 96 then right?

<details>
<summary>Solution</summary>

(a) $1/v$: 0.025 and 0.01667 at 0.5 and 0.25: slope 0.0333, $y$-axis 0.00833: $V_{\max} = 120$, $K_m = 4.0$. (b) $120\cdot8/12 = 80$ ✓, $120\cdot16/20 = 96$ ✓. (c) 106.7. (d) Too much substrate slows it down. (e) $88 = 3{,}840/(36 + 1{,}024/K_i)$: $1{,}024/K_i = 7.64$, $K_i = 134$ mM. (f) With it, $120\cdot16/(20 + 1.9) = 88$. So both can't be right: with this $K_i$, the value at 16 would have to be lower, too. The model's too simple, or the last two samples were not made up the same way. Honest data sometimes only tell you that you have to measure again.

</details>
