---
topic: "maths-4-c-003-conjectures-and-proving-them"
---

### 1. Break a conjecture

"The number $n^2 + n + 41$ is always prime." Try some values. Is it true?

<details>
<summary>Solution</summary>

With 0, 1, 2, 3… it gives 41, 43, 47, 53: all primes, up to $n = 39$. But with $n = 40$: $40^2 + 40 + 41 = 40 \cdot 41 + 41 = 41^2$. One counterexample is enough to bring it down. Forty successes weren't a proof.

</details>

### 2. By induction

Prove that $1 + 3 + 5 + \dots + (2n - 1) = n^2$.

<details>
<summary>Solution</summary>

With $n = 1$: $1 = 1$. Suppose that it holds for $n$. Add the next odd number, $2n + 1$, to both sides: the left is the sum up to $n + 1$, and the right is $n^2 + 2n + 1 = (n + 1)^2$. So it holds for $n + 1$, and for all.

</details>

### 3. By contradiction

Prove that there are infinitely many prime numbers.

<details>
<summary>Solution</summary>

Suppose that there were only $p_1, p_2, \dots, p_k$. Take $N = p_1 p_2 \cdots p_k + 1$. Divided by any of them it leaves a remainder of 1, so none of them divides it. But every number greater than 1 has some prime divisor. There's a prime that wasn't on the list, and the list was supposed to be complete. Euclid found this 2,300 years ago.

</details>
