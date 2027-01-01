---
title: "Conditional Probability with Tables and Trees"
level: 3
subject: maths
unit: "L"
order: 4
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "New information changes a probability. Tables and trees show how, and they reveal why a positive medical test may be less alarming than it looks."
---
You roll a die in secret and somebody says "it's even". The probability of a 6 was $\frac{1}{6}$, and now it is $\frac{1}{3}$. The die hasn't changed, but what you know has. Probability measures what you know, so each piece of information can move it, and there is a careful way to do the update.

## What is conditional probability?

$P(A|B)$ is the probability of $A$ **given that** $B$ has happened. The world shrinks to $B$, and you ask what fraction of it also belongs to $A$:

$$
P(A|B) = \frac{P(A \cap B)}{P(B)}
$$

The symbol $\cap$ means "and". For the die, $\frac{1/6}{1/2} = \frac{1}{3}$.

## How do you use a two-way table?

A company has 200 employees. Some work remotely.

| | Remote | Office | Total |
| --- | --- | --- | --- |
| Engineers | 54 | 36 | 90 |
| Others | 26 | 84 | 110 |
| **Total** | 80 | 120 | 200 |

Choose one at random.

- $P(\text{remote}) = \frac{80}{200} = 0.40$. The whole table counts.
- $P(\text{engineer and remote}) = \frac{54}{200} = 0.27$. One cell over the total.
- $P(\text{remote}|\text{engineer}) = \frac{54}{90} = 0.60$. Only the row of engineers counts.
- $P(\text{engineer}|\text{remote}) = \frac{54}{80} = 0.675$. Only the column of remote workers counts.

The last two aren't the same. The word after "given that" tells you the denominator.

### Are the two events independent?

They are **independent** if knowing one doesn't change the other: $P(A|B) = P(A)$, or in another form $P(A \cap B) = P(A) \times P(B)$. Here $P(\text{remote}|\text{engineer}) = 0.60$ and $P(\text{remote}) = 0.40$. They aren't independent, because being an engineer makes remote work more likely.

## How do you use a tree?

A tree fits when things happen in steps. The second set of branches carries conditional probabilities.

A factory has two machines. Machine 1 makes 70% of the parts, and 2% of its parts are faulty. Machine 2 makes 30%, and 5% of its parts are faulty.

![A tree with two first branches, machine 1 with 0.70 and machine 2 with 0.30. From each one leave two branches, faulty and good, with 0.02 and 0.98 for machine 1, and 0.05 and 0.95 for machine 2.](/figures/machine-tree.svg)

**Multiply along a path:** machine 1 and faulty, $0.70 \times 0.02 = 0.014$. Machine 2 and faulty, $0.30 \times 0.05 = 0.015$.

**Add the paths** that lead to the same event. The probability that a part is faulty is $0.014 + 0.015 = 0.029$. This is the **total probability**.

## How do you go backward?

A part turns out to be faulty. Which machine did it come from? You know the end of the path and ask about its beginning. Use the definition:

$$
P(M_2|F) = \frac{P(M_2 \cap F)}{P(F)} = \frac{0.015}{0.029} = 0.517
$$

Machine 2 makes less than a third of the parts and more than half of the faulty ones. This way of reversing a condition is **Bayes' theorem**.

### Why isn't a positive test the end of the world?

A disease affects 1 person in 200. A test finds 98% of the sick people, and it gives a false alarm in 3% of the healthy ones. Your test is positive. How worried should you be?

Imagine 20,000 people and count them.

| | Positive | Negative | Total |
| --- | --- | --- | --- |
| Sick | 98 | 2 | 100 |
| Healthy | 597 | 19,303 | 19,900 |
| **Total** | 695 | 19,305 | 20,000 |

Of the 695 positives, only 98 are sick: $\frac{98}{695} = 0.14$. The probability is 14%, although the test looks excellent. There are so many healthy people that even a small share of false alarms outnumbers the true cases. Doctors repeat the test or use a different one, and the second result is worth much more, since you now start from 14% instead of 0.5%.

Turning a table of percentages into a crowd of imaginary people is the safest trick in this whole subject.

## Your turn

**What changes when you calculate a conditional probability?** The set of possible cases. You keep only those in which the condition is true, and that becomes the new total.

**In the table of employees, what is the probability that somebody from the office is an engineer?** Only the 120 people in the office count, and 36 of them are engineers, so it is $\frac{36}{120} = 0.30$.

**How can you test whether two events are independent?** Compare $P(A \cap B)$ with $P(A) \times P(B)$. If they are equal, the events are independent.

**In a tree, when do you multiply and when do you add?** You multiply the probabilities along one path, and you add the results of all the different paths that lead to the event you want.

**Is $P(\text{sick}|\text{positive})$ the same as $P(\text{positive}|\text{sick})$?** They are very different. In the example the second is 98% and the first only 14%, because the healthy people are far more numerous.

## What to take away

A conditional probability uses only the cases in which the condition is true. In a table, the word after "given that" chooses the row or the column. In a tree, multiply along the paths and add the paths. To reverse a condition, divide the path you want by the total of all the paths that end the same way. Checking with a large number of imaginary people avoids most mistakes.
