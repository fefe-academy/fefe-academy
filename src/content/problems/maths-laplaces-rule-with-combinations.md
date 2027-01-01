---
topic: "maths-laplaces-rule-with-combinations"
---

### 1. Marbles

A bag has 6 white, 5 black and 4 red balls. You take 4. Find the probability of **a)** 2 white and 2 black, **b)** no red, **c)** at least one red, **d)** all the same color.

<details>
<summary>Solution</summary>

$\binom{15}{4} = 1365$. a) $\frac{15 \cdot 10}{1365} = 11.0\%$. b) $\frac{330}{1365} = 24.2\%$. c) 75.8%. d) $\frac{15 + 5 + 1}{1365} = 1.5\%$.

</details>

### 2. Lottery

In another lottery, you choose 5 of 50 numbers and 2 of 12 stars. What's the chance of hitting everything? Of exactly 4 numbers and no star? If you played 100 tickets a week, how long would you wait for the big prize on average?

<details>
<summary>Solution</summary>

$2118760 \cdot 66 = 139838160$. $\frac{5 \cdot 45}{2118760} \cdot \frac{45}{66} = 7.24 \cdot 10^{-5}$: one in 13,811. 1.4 million weeks: about 27,000 years.

</details>

### 3. Cards

You get 5 cards out of 52. What's the probability of **a)** exactly 2 aces, **b)** at least one ace, **c)** all five different in rank?

<details>
<summary>Solution</summary>

a) $\frac{6 \cdot 17296}{2598960} = 3.99\%$. b) $1 - \frac{1712304}{2598960} = 34.1\%$. c) $\frac{1287 \cdot 1024}{2598960} = 50.7\%$.

</details>

### 4. How many do you have to test?

Out of 50 parts, 5 are bad. How many do you have to test at least, so that you find a bad one with a probability of over 50%?

<details>
<summary>Solution</summary>

None among $k$: $k = 6$: $\frac{45 \cdot 44 \cdot 43 \cdot 42 \cdot 41 \cdot 40}{50 \cdot 49 \cdot 48 \cdot 47 \cdot 46 \cdot 45} = 0.5126$; $k = 7$: $\cdot \frac{39}{44} = 0.454$. So 7.

</details>

### 5. Birthdays

In a group of $n$ people, what's the probability that at least two of them have their birthday in the same **month**? (Take all the months as equally likely.) From which $n$ on is it over 50%? Over 95%?

<details>
<summary>Solution</summary>

None: $\frac{12 \cdot 11 \cdots (13 - n)}{12^n}$. $n = 4$: $0.573$; $n = 5$: $0.382$. So from 5 on: 61.8%. $n = 8$: $0.0464$: from 8 on, 95.4%.

</details>
