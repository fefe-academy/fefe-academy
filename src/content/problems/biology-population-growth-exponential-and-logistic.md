---
topic: "biology-population-growth-exponential-and-logistic"
---

### 1. Births and deaths

A town of swifts has 400 birds. In one year, 260 young fly out, 180 birds die, 40 arrive and 20 leave. (a) Find the new number. (b) Find b, d and r (without migration). (c) In how many years would they double at this r?

<details>
<summary>Solution</summary>

(a) 500. (b) 0.65, 0.45, 0.20. (c) $0.693/0.20 = 3.5$ years.

</details>

### 2. Counting voles and daisies

(a) 48 beetles are marked. In the second catch of 60, 9 are marked. How many are there? (b) In 12 squares of 0.25 m², you find 5, 0, 3, 8, 2, 6, 4, 7, 1, 3, 5, 4 daisies. How many are there on a meadow of 800 m²? (c) For which of the two would it matter that they form groups?

<details>
<summary>Solution</summary>

(a) 320. (b) Mean 4.0 per square = 16 per m²: 12,800. (c) For daisies: random squares may all miss the clumps or all hit them. You need more squares then.

</details>

### 3. Growth year by year

A pond: K = 600 fish, r = 0.80 per year. (a) Find dN/dt at N = 60, 300 and 540. (b) At N = 700? (c) How many could you catch each year forever, and at what size of the population?

<details>
<summary>Solution</summary>

(a) $0.8\cdot 60\cdot 0.9 = 43$; $0.8\cdot 300\cdot 0.5 = 120$; $0.8\cdot 540\cdot 0.1 = 43$. (b) $0.8\cdot 700\cdot(1-7/6) = -93$: it shrinks. (c) 120 a year at N = 300.

</details>

### 4. When is it half full?

Logistic: K = 1,000, $N_0 = 10$, r = 0.30 per month. (a) Show that N = K/2 is reached when $e^{rt} = (K-N_0)/N_0$. (b) Find this time. (c) When are there 900? (d) How long does it take from 100 to 900, and how does this depend on $N_0$?

<details>
<summary>Solution</summary>

(a) $N = K/2$ means that the denominator is 2: $\frac{K-N_0}{N_0}e^{-rt} = 1$. (b) $t = \ln 99/0.30 = 15.3$ months. (c) $99\,e^{-0.3t} = 1/9$: $t = \ln 891/0.3 = 22.6$ months. (d) 100 at: $99e^{-0.3t} = 9$, $t = 8.0$. So it takes 14.6 months ($2\ln 9/r$), whatever $N_0$ is. $N_0$ only shifts the curve.

</details>

### 5. How many whales may be caught?

Blue whales in the south: K = 240,000, r = 0.08 per year. In 1930, there were 180,000. (a) Find the natural growth. (b) 29,000 were killed in that season. By how much did the population shrink? (c) What would have been the largest sustainable catch? (d) In 1973, 360 were left. How long does it take to reach 120,000 without hunting? (e) Why is the real recovery a bit slower at the start?

<details>
<summary>Solution</summary>

(a) $0.08\cdot 180{,}000\cdot 0.25 = 3{,}600$. (b) 25,400 in a single season. (c) $0.08\cdot 120{,}000\cdot 0.5 = 4{,}800$. (d) $t = \ln\frac{239{,}640}{360}/0.08 = 81$ years: about 2054. (e) With so few animals, they hardly find a partner in the vast sea, and some were still being hunted illegally.

</details>

### 6. Mosquito or elephant?

Mosquito: $r = 0.20$ per day, K = 10⁶ in a marsh. Elephant: $r = 0.05$ per year, K = 2,000 in a park. 95% are killed in both. (a) How long does each take to get back to 50% of K? (b) What constant share of the elephants could be shot each year so that N stays at 1,600? (c) And of the mosquitoes, to hold them at 10% of K? (d) What's better against mosquitoes: killing them or lowering K?

<details>
<summary>Solution</summary>

(a) $t = \ln\left(\frac{0.95}{0.05}\right)/r = 2.94/r$: 15 days and 59 years. (b) $r(1-N/K) = 0.05\cdot 0.2 = 1\%$, 16 animals a year. (c) $0.20\cdot 0.9 = 18\%$, every single day. (d) Lowering K, in other words removing standing water. Killing has to go on forever, and it breeds resistant ones.

</details>
