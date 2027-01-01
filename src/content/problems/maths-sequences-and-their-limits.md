---
topic: "maths-sequences-and-their-limits"
---

### 1. Limits

**a)** $\frac{n^3 - 1}{4n^3 + n^2}$, **b)** $\frac{\sqrt{9n^2 + 1}}{n + 2}$, **c)** $n - \sqrt{n^2 - 6n}$, **d)** $\frac{2^n + 7^n}{7^n - 1}$, **e)** $\frac{(-1)^n}{\sqrt n}$.

<details>
<summary>Solution</summary>

$\frac 14$; 3; 3; 1; 0.

</details>

### 2. How far?

For $a_n = \frac{2n + 3}{n + 1}$, find the limit, show that the sequence decreases, and say from which $n$ on the distance to the limit is less than 0.01.

<details>
<summary>Solution</summary>

$2 + \frac{1}{n + 1}$: limit 2, decreasing. $n + 1 > 100$: from $n = 100$ on.

</details>

### 3. A savings account with a leak

Every year, a bank takes 2% of what you have as a fee, and you pay in 600. You begin with 600. Write the rule. Is there a limit? After how many years do you have 90% of it?

<details>
<summary>Solution</summary>

$a_{n + 1} = 0.98a_n + 600$, $L = 30000$. $a_n = 30000(1 - 0.98^n)$. $0.98^n = 0.1$: $n = 114$ years.

</details>

### 4. Roots in roots

$a_1 = \sqrt 2$, $a_{n + 1} = \sqrt{2 + a_n}$. Show that it's increasing and bounded by 2. Find the limit.

<details>
<summary>Solution</summary>

If $a_n < 2$, then $a_{n + 1} < \sqrt 4 = 2$. $a_{n + 1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$. $L^2 = L + 2$: $L = 2$.

</details>

### 5. A growing sum

$s_n = \frac 12 + \frac 14 + \dots + \frac{1}{2^n}$ and $h_n = 1 + \frac 12 + \frac 13 + \dots + \frac 1n$. Show that the first has a limit. Show that the second hasn't, by grouping: $\frac 13 + \frac 14 > \frac 12$, $\frac 15 + \dots + \frac 18 > \frac 12$…

<details>
<summary>Solution</summary>

$s_n = 1 - \frac{1}{2^n} \to 1$. In $h_n$, each group is more than $\frac 12$, and there are infinitely many groups: it grows without bound, although very slowly.

</details>
