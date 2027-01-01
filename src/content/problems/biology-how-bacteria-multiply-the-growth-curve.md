---
topic: "biology-how-bacteria-multiply-the-growth-curve"
---

### 1. First doublings

A culture starts with 500 cells, g = 25 min. (a) How many are there after 2 h 30 min? (b) After how many minutes are there 256,000?

<details>
<summary>Solution</summary>

(a) 6 doublings: $500\cdot 64 = 32{,}000$. (b) $256{,}000/500 = 512 = 2^9$: $9\cdot 25 = 225$ min.

</details>

### 2. From the plate to the flask

From a dilution of $10^{-5}$, 0.2 mL is spread on each of three plates. Colonies: 112, 98, 105. (a) Find the mean. (b) How many cells were in 1 mL of the sample? (c) On the plate with $10^{-3}$, they expect how many? Why isn't it counted?

<details>
<summary>Solution</summary>

(a) 105. (b) $105/(0.2\cdot 10^{-5}) = 5.25\cdot 10^7$ per mL. (c) $105\cdot 100 = 10{,}500$. The colonies grow into one another, so you can't count them.

</details>

### 3. Reading the curve

Time (h) and cells/mL: 0: $10^4$; 1: $10^4$; 2: $4\cdot 10^4$; 3: $1.6\cdot 10^5$; 4: $6.4\cdot 10^5$; 8: $5\cdot 10^8$; 12: $5\cdot 10^8$. (a) How long is the lag phase? (b) Find the generation time. (c) When would it have reached $5\cdot 10^8$ at this speed? (d) What happened after that?

<details>
<summary>Solution</summary>

(a) About 1 h. (b) It quadruples every hour, so $g = 30$ min. (c) From $10^4$: a factor of $5\cdot 10^4$, which is 15.6 doublings or 7.8 h, plus the lag phase: 8.8 h. Since it's already there by about 8 h, the values fit roughly (the start of the lag isn't sharp). (d) Stationary phase: food's used up.

</details>

### 4. Heating the milk

Milk contains $10^5$ germs/mL. At 72 °C, D = 3.0 s. (a) How many survive 15 s? (b) How long would it take to get down to 1 in 1,000 L? (c) Why doesn't pasteurized milk keep forever?

<details>
<summary>Solution</summary>

(a) $10^5\cdot 10^{-5} = 1$ per mL. (b) 1,000 L = $10^6$ mL contain $10^{11}$ germs. To get down to 1, you need 11 D = 33 s. (c) A few survive, and spores aren't killed at 72 °C at all. In the refrigerator, they slowly keep growing.

</details>

### 5. Antibiotic in the log phase

A culture with $10^3$ cells/mL doubles every 30 min. After 5 h, an antibiotic is added that kills 90% every hour. (a) How many are there when it's added? (b) How many are left after 4 h of treatment? (c) One cell in $10^7$ is resistant, and the flask holds 100 mL. How many resistant ones are there at the time of treatment? (d) They keep doubling. After how many hours of treatment are there more resistant ones than normal ones in the flask?

<details>
<summary>Solution</summary>

(a) $10^3\cdot 2^{10} = 1.02\cdot 10^6$/mL. (b) $1.02\cdot 10^6\cdot 10^{-4} = 102$/mL. (c) In total $1.02\cdot 10^8$, so about 10. (d) Normal: $1.02\cdot 10^8\cdot 10^{-t}$, resistant: $10\cdot 4^t$. Equal when $(40)^t = 1.02\cdot 10^7$, so $t = 7.0/1.60 = 4.4$ h. After that, the flask belongs to the resistant ones, and the antibiotic's useless.

</details>

### 6. Yogurt planning

A yogurt maker needs $5\cdot 10^8$ bacteria per mL. 1 L of milk gets 20 mL of finished yogurt with $5\cdot 10^8$/mL. At 42 °C, g = 35 min, with a lag phase of 40 min. (a) What's the number per mL at the start? (b) How long does it take? (c) And at 30 °C with g = 90 min and a lag of 2 h? (d) Someone puts in 40 mL instead of 20. How much time does this save at 42 °C?

<details>
<summary>Solution</summary>

(a) $20\cdot 5\cdot 10^8/1{,}020 = 9.8\cdot 10^6$/mL. (b) Factor 51, 5.67 doublings: $5.67\cdot 35 = 199$ min plus 40 = 239 min, about 4 h. (c) $5.67\cdot 90 + 120 = 630$ min = 10.5 h. (d) Almost exactly one doubling, 35 min (a tiny bit less because the volume grows too). Twice the starter saves only half an hour. That's what exponential means.

</details>
