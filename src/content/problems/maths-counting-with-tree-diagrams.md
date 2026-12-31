---
topic: "maths-counting-with-tree-diagrams"
---

### 1. License plates

A license plate has 4 digits followed by 3 letters from an alphabet of 20 consonants. How many plates are possible? How many years would they last if 1.5 million cars were registered each year?

<details>
<summary>Solution</summary>

$10^4 \times 20^3 = 10{,}000 \times 8{,}000 = 80{,}000{,}000$ plates. They would last $80 \div 1.5 = 53$ years.

</details>

### 2. The bookshelf

In how many ways can you place 5 different books on a shelf? In how many of them are two particular books next to each other?

<details>
<summary>Solution</summary>

$5 \times 4 \times 3 \times 2 \times 1 = 120$ ways.

Tie the two books together and treat them as one. Now there are 4 objects, with $4 \times 3 \times 2 \times 1 = 24$ orders. The two tied books can be placed in 2 ways, so there are 48.

</details>

### 3. A committee

From a group of 9 people, a committee of 3 is chosen. How many are possible? And if one of the three is the president?

<details>
<summary>Solution</summary>

With an order there are $9 \times 8 \times 7 = 504$. The order doesn't matter, so divide by 6: 84 committees.

If one of them is president, each committee has 3 candidates: $84 \times 3 = 252$.

</details>

### 4. Two marbles

A bag has 4 red, 3 blue and 2 green marbles. You take two without returning the first. What is the probability that they have the same color?

<details>
<summary>Solution</summary>

Add the three paths: $\frac{4}{9} \times \frac{3}{8} + \frac{3}{9} \times \frac{2}{8} + \frac{2}{9} \times \frac{1}{8} = \frac{12 + 6 + 2}{72} = \frac{20}{72} = \frac{5}{18}$, about 28%.

</details>

### 5. Birthdays

In a group of 5 people, what is the probability that at least two of them have their birthday in the same month? Suppose that all the months are equally likely.

<details>
<summary>Solution</summary>

Count the opposite, that all five months are different. There are $12^5 = 248{,}832$ possible results, and $12 \times 11 \times 10 \times 9 \times 8 = 95{,}040$ without any repetition.

The probability of no repetition is $\frac{95{,}040}{248{,}832} = 0.382$. At least two share a month with a probability of $1 - 0.382 = 0.618$, about 62%.

</details>
