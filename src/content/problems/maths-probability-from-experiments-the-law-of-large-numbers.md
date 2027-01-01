---
topic: "maths-probability-from-experiments-the-law-of-large-numbers"
---

### 1. The dented die

A die with a dent is thrown 400 times: 1: 52, 2: 61, 3: 70, 4: 68, 5: 59, 6: 90. Estimate the probabilities for a 6, for an even number, and for less than 3. Is the die fair?

<details>
<summary>Solution</summary>

$0.225$; $\frac{61 + 68 + 90}{400} = 0.5475$; $\frac{113}{400} = 0.2825$. The 6 should have 0.167. The difference is 0.058, and the rule of thumb allows 0.05. So it's suspicious. Throw it again 1,000 times.

</details>

### 2. The ticket inspector

On a bus line, 1 in 40 passengers doesn't have a ticket. A ticket costs \$1.80, and the fine's \$60. Does it pay to ride without a ticket if you get checked on every 50th ride? And on every 25th?

<details>
<summary>Solution</summary>

50 rides with a ticket: \$90. Without: \$60 on average. So it would pay. Every 25th: tickets \$45, fine \$60. It doesn't. That's how transport companies decide how often to check. (Whether it's **right** is another question, and math has nothing to say about it.)

</details>

### 3. How many?

How often would you have to throw a coin, by the rule of thumb, to be sure about its share of heads to within 1 percentage point? And to within 0.1? What does that mean for somebody who claims that a coin shows heads 50.2% of the time?

<details>
<summary>Solution</summary>

$\frac{1}{\sqrt{n}} = 0.01$: 10,000 times. $0.001$: a million times. To prove 0.2 points, you'd need $\frac{1}{\sqrt{n}} < 0.002$, at least 250,000 throws. Ask how many there were.

</details>

### 4. Throwing pi

In a square with the side 2, there's a circle with the radius 1. Rain falls evenly on the square. What's the chance that a drop lands in the circle? Of 5,000 drops, 3,940 were inside. What do you get for π?

<details>
<summary>Solution</summary>

$\frac{\pi}{4} \approx 0.785$. $\pi \approx 4 \cdot \frac{3940}{5000} = 3.152$. Not bad for rain.

</details>

### 5. A question with a secret

How many students have ever cheated on a test? Nobody would admit it. So everybody secretly throws a coin. Heads: answer "yes", no matter what. Tails: tell the truth. Of 400 students, 260 say "yes". Estimate the share who have cheated. Why can nobody be found out?

<details>
<summary>Solution</summary>

About 200 threw heads and said "yes". So of the other 200, about 60 said "yes" honestly: 30%. If somebody says "yes", nobody knows whether it was the coin. That trick really is used in studies.

</details>
