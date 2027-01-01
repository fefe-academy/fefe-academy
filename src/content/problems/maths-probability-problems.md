---
topic: "maths-probability-problems"
---

### 1. The school fair

At a school fair, you pay \$2 and draw one of 50 slips. 1 wins \$20, 4 win \$5, and 10 win \$2. What do you win on average? What does the school earn if all the slips are sold? At which price would it be fair?

<details>
<summary>Solution</summary>

$\frac{20 + 20 + 20}{50} = \text{\textdollar}1.20$. The school earns $100 - 60 = \text{\textdollar}40$. Fair would be \$1.20.

</details>

### 2. A table with four fields

60% of the visitors to a movie theater are under 25. 70% of those buy popcorn, and only 40% of the others do. What share of all visitors buys popcorn? Somebody's holding popcorn. How likely is it that they're under 25?

<details>
<summary>Solution</summary>

$0.6 \cdot 0.7 + 0.4 \cdot 0.4 = 0.42 + 0.16 = 0.58$. $\frac{0.42}{0.58} \approx 72.4\%$.

</details>

### 3. Three hunters

Three hunters aim at the same duck, independently of each other. They hit with $\frac{1}{2}$, $\frac{1}{3}$ and $\frac{1}{4}$. What's the chance that the duck survives? That exactly one hits?

<details>
<summary>Solution</summary>

Survives: $\frac{1}{2} \cdot \frac{2}{3} \cdot \frac{3}{4} = \frac{1}{4}$. Exactly one: $\frac{1}{2} \cdot \frac{2}{3} \cdot \frac{3}{4} + \frac{1}{2} \cdot \frac{1}{3} \cdot \frac{3}{4} + \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{1}{4} = \frac{6 + 3 + 2}{24} = \frac{11}{24}$.

</details>

### 4. Three doors

Behind one of three doors there's a car, and behind the other two there are goats. You choose a door. The host, who knows where the car is, opens **another** door with a goat behind it, and asks if you want to switch. Should you? Draw the tree.

<details>
<summary>Solution</summary>

With $\frac{1}{3}$, you chose the car. Then switching loses. With $\frac{2}{3}$, you chose a goat. Then the host has to show you the **other** goat, and the car's behind the last door, so switching wins. Switch: $\frac{2}{3}$. Stay: $\frac{1}{3}$. Imagine it with 100 doors, where the host opens 98 of them, and it's obvious.

</details>

### 5. All the stickers

In every box of cereal, there's one of 4 different figures, all equally likely. How many boxes do you need on average to get all of them? (If something has the chance $p$, you need $\frac{1}{p}$ tries on average.) What's the chance that exactly 4 boxes are enough?

<details>
<summary>Solution</summary>

The first box always brings a new one. Then the chance for a new one's $\frac{3}{4}$, then $\frac{2}{4}$, then $\frac{1}{4}$: $1 + \frac{4}{3} + 2 + 4 = \frac{25}{3} \approx 8.3$ boxes. Exactly 4: $\frac{3}{4} \cdot \frac{2}{4} \cdot \frac{1}{4} = \frac{6}{64} \approx 9.4\%$.

</details>
