---
topic: "maths-loans-installments-and-interest"
---

### 1. Two accounts

Which account is better for 5,000 dollars over 3 years: 3.5% a year paid once a year, or 3.45% a year paid monthly?

<details>
<summary>Solution</summary>

The first gives $5{,}000 \times 1.035^3 = 5{,}543.59$. The second gives $5{,}000 \times 1.002875^{36} = 5{,}544.36$. The second is slightly better, by less than one dollar.

</details>

### 2. How long?

How many years does a capital need to double at 4% a year? And at 8%?

<details>
<summary>Solution</summary>

$n = \frac{\ln 2}{\ln 1.04} = 17.7$ years, and $\frac{\ln 2}{\ln 1.08} = 9.0$ years. A handy rule: divide 72 by the percentage.

</details>

### 3. The car

A car costs 18,000 dollars. You pay 3,000 now and the rest in 48 monthly payments at 6% a year. Find the payment and the total interest.

<details>
<summary>Solution</summary>

$C = 15{,}000$, $i = 0.005$, $n = 48$. $P = 15{,}000 \times \dfrac{0.005 \times 1.005^{48}}{1.005^{48} - 1} = 352.28$ dollars. The interest is $48 \times 352.28 - 15{,}000 = 1{,}909$ dollars.

</details>

### 4. What is still owed

In the loan of 200,000 dollars, how much is still owed after 10 years?

<details>
<summary>Solution</summary>

It is the value of the loan minus that of the payments, both on that date: $200{,}000(1 + i)^{120} - P\,\dfrac{(1 + i)^{120} - 1}{i}$.

$(1 + i)^{120} = 1.49083$. The result is $298{,}166 - 140{,}597 = 157{,}569$ dollars. After a third of the time, only a fifth has been paid back.

</details>

### 5. Forever

A foundation wants to give a prize of 6,000 dollars every year, forever, with the first one a year from now. How much money does it need if it earns 4% a year?

<details>
<summary>Solution</summary>

The present value is an infinite geometric sum: $\dfrac{6{,}000}{1.04} + \dfrac{6{,}000}{1.04^2} + \cdots$, with ratio $\dfrac{1}{1.04}$. Its sum is $\dfrac{6{,}000/1.04}{1 - 1/1.04} = \dfrac{6{,}000}{0.04} = 150{,}000$ dollars.

It makes sense: 4% of 150,000 is 6,000, so the interest pays the prize and the capital is never touched.

</details>
