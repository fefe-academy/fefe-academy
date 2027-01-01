---
title: "Events and the Axioms of Probability"
level: 5
subject: maths
unit: "J"
order: 1
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three short rules, and all of probability follows from them. Learn to translate words into unions, intersections and complements, and to prove things with them."
---
In 1900, the mathematician David Hilbert gave a list of 23 unsolved problems to the world. In number six, he complained that nobody could really say what probability is. People had been calculating with it for 250 years! They'd won money and insured ships with it, and still it was a house without a foundation. It took until 1933. Then a young Russian named Kolmogorov wrote down three sentences, and the house has been standing firmly ever since.

## Words and sets

The **sample space** $\Omega$ contains every possible outcome. An **event** is a part of it. You can do everything with events that you can do with sets.

| In words | In symbols |
| --- | --- |
| not $A$ | $\bar A$ |
| $A$ or $B$ (or both) | $A \cup B$ |
| $A$ and $B$ | $A \cap B$ |
| $A$ but not $B$ | $A \cap \bar B = A - B$ |
| neither $A$ nor $B$ | $\bar A \cap \bar B = \overline{A \cup B}$ |
| not both | $\overline{A \cap B} = \bar A \cup \bar B$ |
| exactly one of them | $(A \cap \bar B) \cup (\bar A \cap B)$ |
| $A$ and $B$ can't happen together | $A \cap B = \emptyset$ (incompatible) |

Rows five and six are **De Morgan's laws**. The bar breaks, and the sign turns over.

**Example 1.** A die. $A$ = even = $\{2, 4, 6\}$, $B$ = more than 3 = $\{4, 5, 6\}$. $A \cup B = \{2, 4, 5, 6\}$, $A \cap B = \{4, 6\}$, $A - B = \{2\}$, $\overline{A \cup B} = \{1, 3\} = \bar A \cap \bar B$ ✓.

![Two overlapping circles in a rectangle with four differently colored regions: only A, both, only B, neither.](/figures/vennhouse.svg)

## The three axioms

1. $P(A) \ge 0$
2. $P(\Omega) = 1$
3. If $A$ and $B$ are incompatible, $P(A \cup B) = P(A) + P(B)$.

That's all. They don't say what probability **is**, only how it behaves. You may think of a frequency, of area or of your own degree of belief. As long as it follows these three rules, all the theorems hold.

## What follows from them

**The opposite:** $A$ and $\bar A$ are incompatible and together they're $\Omega$. So $P(A) + P(\bar A) = 1$: $P(\bar A) = 1 - P(A)$. And $P(\emptyset) = 0$.

**The difference:** $A$ consists of the part in $B$ and the part outside. So $P(A - B) = P(A) - P(A \cap B)$.

**The union:** $A \cup B$ consists of $A - B$ and $B$:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

**Order:** if $A \subseteq B$, then $P(A) \le P(B)$.

Nobody had to measure or try out anything. Three sentences went in, and four came out.

**Example 2.** In a town, 60% have a bicycle, 50% a car and 35% both. At least one: $0.6 + 0.5 - 0.35 = 0.75$. Neither: 0.25. Only a bicycle: $0.25$. Exactly one: $0.25 + 0.15 = 0.40$.

Draw the two circles, and begin with the **middle**. Everything else follows.

**Example 3.** Somebody claims that 70% like tea, 60% like coffee and 20% like both. That's impossible: $0.7 + 0.6 - 0.2 = 1.1$. In general, $P(A \cap B) \ge P(A) + P(B) - 1$, so here at least 30%. And at most 60%. You can catch a liar with the axioms.

## Conditional probability

If you know that $B$ has happened, $B$ is the new world:

$$
P(A|B) = \frac{P(A \cap B)}{P(B)}
$$

**Example 4.** With the bicycles: what part of the car owners has a bicycle? $\frac{0.35}{0.5} = 0.7$. And what part of the cyclists has a car? $\frac{0.35}{0.6} = 0.583$. Two different questions.

**Independent** means that it doesn't matter: $P(A|B) = P(A)$, or

$$
P(A \cap B) = P(A)\cdot P(B)
$$

Here $0.6\cdot0.5 = 0.3 \ne 0.35$: dependent.

**Don't mix up independent and incompatible!** Incompatible events are as dependent as can be: if one happens, the other one's out. If $P(A)$ and $P(B)$ aren't zero, they can't be both.

![On the left the whole rectangle with two circles. On the right only circle B is left as the new world, and the overlap has become a larger part of it.](/figures/shrinkworld.svg)

## Proofs

**Example 5.** If $A$ and $B$ are independent, so are $A$ and $\bar B$. $P(A \cap \bar B) = P(A) - P(A)P(B) = P(A)(1 - P(B)) = P(A)P(\bar B)$ ✓.

**Example 6.** $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cup B) = 0.7$. Independent? $P(A \cap B) = 0.2 = 0.5\cdot0.4$ ✓: yes. $P(\bar A \cap \bar B) = 0.3$. $P(A|\bar B) = \frac{0.3}{0.6} = 0.5$ ✓, still the same.

**Example 7.** $P(\bar A) = 0.6$, $P(B) = 0.3$, $P(A|B) = 0.5$. Then $P(A \cap B) = 0.15$, $P(A \cup B) = 0.4 + 0.3 - 0.15 = 0.55$, $P(B|A) = \frac{0.15}{0.4} = 0.375$, $P(\bar A|\bar B) = \frac{0.45}{0.7} = 0.643$.

**Example 8.** Three events: $P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$. You take away too much in the middle and have to give it back at the end. With 50%, 40%, 30%, pairs of 20%, 15%, 10%, and 5% for all three: $1.2 - 0.45 + 0.05 = 0.80$.

**Example 9.** Three friends each remember to bring the ball with a probability of 0.5, 0.6 and 0.7, independently. At least one ball: $1 - 0.5\cdot0.4\cdot0.3 = 0.94$. With "at least one", go through the **opposite**, always.

## Your turn

**What does $\overline{A \cup B}$ mean in words?** Neither $A$ nor $B$.

**What are the three axioms?** Never negative, the whole space has probability 1, and for incompatible events you add.

**When do you have to subtract $P(A \cap B)$?** In $P(A \cup B)$, because the middle has been counted twice.

**Can incompatible events be independent?** Only if one of them has probability 0.

**What's the difference between $P(A|B)$ and $P(A \cap B)$?** In the first, you already know that $B$ has happened, so $B$ is the new whole.

## What to take away

Translate the words into sets, draw the two circles and begin in the middle. Everything follows from three rules: not negative, total one, and add what can't happen together.
