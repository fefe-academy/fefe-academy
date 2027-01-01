---
topic: "maths-the-total-probability-rule-for-the-first-time"
---

### 1. The whole tree

A school: 45% of the students come by bus, 35% on foot, 20% by bike. 10%, 2% and 5% of them come late. **a)** What percentage is late? **b)** Somebody's late. What's the chance that they came by bus? **c)** Somebody's on time. By bike?

<details>
<summary>Solution</summary>

a) $0.045 + 0.007 + 0.010 = 6.2\%$. b) 72.6%. c) $\frac{0.19}{0.938} = 20.3\%$.

</details>

### 2. Ball into another bag

Bag 1 has 4 white and 2 black balls, and bag 2 has 3 white and 5 black ones. You put a ball from bag 1 into bag 2 without looking, and then take one from bag 2. **a)** What's the probability that it's white? **b)** It's white. What color was the first one, most likely?

<details>
<summary>Solution</summary>

a) $\frac 46 \cdot \frac 49 + \frac 26 \cdot \frac 39 = \frac{22}{54} = 40.7\%$. b) White: $\frac{16}{22} = 72.7\%$.

</details>

### 3. A better test

A disease affects 2% of the people. A test finds 95% of the ill ones, and 4% of the healthy ones are positive. **a)** How sure is a positive result? **b)** In a hospital ward, where 30% have it? **c)** What do you learn from that?

<details>
<summary>Solution</summary>

a) $\frac{0.019}{0.019 + 0.0392} = 32.6\%$. b) $\frac{0.285}{0.285 + 0.028} = 91.1\%$. c) The same test means something different in another group of people.

</details>

### 4. The lie

A witness tells the truth 80% of the time. In a town, 15% of the taxis are blue, and the rest are green. The witness says that the taxi in the accident was blue. What's the probability that it was?

<details>
<summary>Solution</summary>

$\frac{0.15 \cdot 0.8}{0.15 \cdot 0.8 + 0.85 \cdot 0.2} = \frac{0.12}{0.29} = 41.4\%$. It was still more likely green.

</details>

### 5. Three doors

Behind one of three doors, there's a car, and behind the other two, there are goats. You pick door 1. The host knows where the car is, and opens another door with a goat: door 3. Should you change? Work it out with the tree. And what if he opens one of the two by **chance**, and a goat just happens to be there?

<details>
<summary>Solution</summary>

Car 1: he opens 3 with $\frac 12$: $\frac 16$. Car 2: he has to open 3: $\frac 13$. Car 3: never. Changing wins with $\frac{1/3}{1/2} = \frac 23$. By chance: car 1: $\frac 16$, car 2: $\frac 16$: then it's $\frac 12$, and it doesn't matter.

</details>
