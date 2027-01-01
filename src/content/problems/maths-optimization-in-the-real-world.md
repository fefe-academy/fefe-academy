---
topic: "maths-optimization-in-the-real-world"
---

### 1. Concert tickets

At \$30, 400 tickets are sold; for each dollar less, 20 more are sold. The hall has 600 seats. Which price brings in the most?

<details>
<summary>Solution</summary>

$I = (30 - x)(400 + 20x) = 12{,}000 + 200x - 20x^2$: $x = 5$: \$25, 500 tickets, \$12,500. 500 < 600: possible.

</details>

### 2. A cable to an island

An island is 2 km from the coast, the power station is 6 km along it. Cable costs \$50,000 per km in the water and \$30,000 on land. What's the cheapest route?

<details>
<summary>Solution</summary>

$C = 50\sqrt{4 + x^2} + 30(6 - x)$: $50x = 30\sqrt{4 + x^2}$: $1600x^2 = 3600$: $x = 1.5$ km. $C = 125 + 135 = 260$: \$260,000.

</details>

### 3. A poster

A poster should have 600 cm² of printed area, with margins of 3 cm at the top and bottom and 2 cm at the sides. Which size needs the least paper?

<details>
<summary>Solution</summary>

$(x + 4)\left(\frac{600}x + 6\right) = 624 + 6x + \frac{2400}x$: $x = 20$, $y = 30$: paper 24 by 36 cm, 864 cm².

</details>

### 4. The bacteria

$N(t) = 1000\,t^2e^{-t/2}$ is the number of bacteria after $t$ days. When are there the most, and when do they disappear the fastest?

<details>
<summary>Solution</summary>

$N' = 1000t\left(2 - \frac t2\right)e^{-t/2}$: $t = 4$: 2165. $N'' = 0$: $\frac{t^2}4 - 2t + 2 = 0$: $t = 4 + 2\sqrt2 = 6.83$ days.

</details>

### 5. How many engineers?

A project takes $\frac{900}n + 2n$ days with $n$ people (the more people there are, the more they have to talk to each other). Each person costs \$200 a day. Find the fastest team, and the cheapest one. If each day also costs \$8,000 in rent, which team is cheapest?

<details>
<summary>Solution</summary>

Fastest: $n = \sqrt{450} = 21.2$: 21: 84.86 days. Cost of people: $200n\left(\frac{900}n + 2n\right) = 180{,}000 + 400n^2$: one person, who needs 902 days. With rent: $K = 180{,}000 + 400n^2 + \frac{7{,}200{,}000}n + 16{,}000n$: $K' = 800n + 16{,}000 - \frac{7{,}200{,}000}{n^2} = 0$: $n = 15.9$, so 16 people: $K = \text{\textdollar}988{,}400$.

</details>
