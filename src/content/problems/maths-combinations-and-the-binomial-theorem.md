---
topic: "maths-combinations-and-the-binomial-theorem"
---

### 1. Hands of cards

From a deck of 52 cards you receive 5. How many hands are there? How many have exactly 2 aces? How many have all five cards of the same suit?

<details>
<summary>Solution</summary>

All: $\binom{52}{5} = 2{,}598{,}960$. Two aces: $\binom{4}{2} \times \binom{48}{3} = 6 \times 17{,}296 = 103{,}776$. One suit: $4 \times \binom{13}{5} = 4 \times 1{,}287 = 5{,}148$.

</details>

### 2. Diagonals

How many diagonals does a polygon with 12 sides have? How many triangles can you make with its corners?

<details>
<summary>Solution</summary>

Any two corners make a segment: $\binom{12}{2} = 66$. Twelve of them are sides, so there are 54 diagonals. Triangles: $\binom{12}{3} = 220$.

</details>

### 3. Expand

Expand $\left(3x + \dfrac{1}{x}\right)^4$.

<details>
<summary>Solution</summary>

$81x^4 + 4 \times 27x^3 \times \frac{1}{x} + 6 \times 9x^2 \times \frac{1}{x^2} + 4 \times 3x \times \frac{1}{x^3} + \frac{1}{x^4} = 81x^4 + 108x^2 + 54 + \dfrac{12}{x^2} + \dfrac{1}{x^4}$.

</details>

### 4. The term without x

Find the term without $x$ in the expansion of $\left(2x^2 - \dfrac{1}{x}\right)^{12}$.

<details>
<summary>Solution</summary>

The general term is $\binom{12}{k}(2x^2)^{12-k}\left(-\frac{1}{x}\right)^k$, with exponent $24 - 2k - k = 24 - 3k$. It is zero for $k = 8$.

The term is $\binom{12}{8} \times 2^4 \times (-1)^8 = 495 \times 16 = 7{,}920$.

</details>

### 5. The walk through the city

In a city with straight streets you must walk 6 blocks east and 4 blocks north. How many shortest routes are there? How many pass through the bakery, which is 2 blocks east and 3 blocks north of the start?

<details>
<summary>Solution</summary>

Each route is a list of 10 moves, 4 of them north. Choose which: $\binom{10}{4} = 210$.

To the bakery there are $\binom{5}{2} = 10$ routes. From there you still need 4 east and 1 north: $\binom{5}{1} = 5$. Multiply: 50 routes.

</details>
