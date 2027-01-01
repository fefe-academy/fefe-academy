---
title: "Events, Axioms and Conditional Probability"
level: 4
subject: maths
unit: "L"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Three small rules are enough for the whole theory of probability. Build everything from them, and see how new information changes what is likely."
---
In 1933, a Russian mathematician wrote a thin book in which he cleaned up. For 300 years, people had been calculating with probabilities, with dice, with insurance, with the stars, and nobody had said exactly what a probability **is**. Andrey Kolmogorov didn't say it, either. He only wrote down how it has to behave: three sentences. Everything else, from the coin to the weather forecast, can be built out of them.

## The language

The **sample space** $\Omega$ is the set of all the outcomes, and an **event** is a part of it.

| In words | In symbols |
| --- | --- |
| $A$ or $B$ (or both) | $A \cup B$ |
| $A$ and $B$ | $A \cap B$ |
| not $A$ | $\bar A$ |
| $A$ but not $B$ | $A \cap \bar B$ |
| they can't both happen | $A \cap B = \emptyset$: **incompatible** |

**De Morgan**: $\overline{A \cup B} = \bar A \cap \bar B$ and $\overline{A \cap B} = \bar A \cup \bar B$. "Neither of them" and "not both": in everyday language, they're mixed up all the time.

![Two Venn diagrams: on the left, everything outside both circles is shaded, on the right, everything except the part where they overlap.](/figures/demorgan.svg)

## Three axioms

1. $P(A) \ge 0$
2. $P(\Omega) = 1$
3. If $A$ and $B$ are incompatible, then $P(A \cup B) = P(A) + P(B)$.

And now, build:

**Example 1.** $A$ and $\bar A$ are incompatible, and together they're $\Omega$. So $P(A) + P(\bar A) = 1$: $P(\bar A) = 1 - P(A)$. Proved.

**Example 2.** $A = (A \cap B) \cup (A \cap \bar B)$, so $P(A \cap \bar B) = P(A) - P(A \cap B)$. And from this:

$$
P(A \cup B) = P(A) + P(B) - P(A \cap B)
$$

You take away once what you've counted twice.

**Example 3.** $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cup B) = 0.7$. $P(A \cap B) = 0.2$. Only $A$: 0.3. Neither: 0.3. Exactly one: $0.3 + 0.2 = 0.5$.

A table does the same, and it's nearly impossible to go wrong:

| | $B$ | $\bar B$ | |
| --- | --- | --- | --- |
| $A$ | 0.2 | 0.3 | 0.5 |
| $\bar A$ | 0.2 | 0.3 | 0.5 |
| | 0.4 | 0.6 | 1 |

## When you know something

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

"The probability of $A$, **given** $B$." $B$ has happened, so it's your new world, and everything outside doesn't exist anymore.

![A Venn diagram in which everything outside the circle B has been darkened. Only the overlap with A still counts, compared with B.](/figures/newworld.svg)

**Example 4.** A die: $A$ = "a 6", $B$ = "even". $P(A \mid B) = \frac{1/6}{1/2} = \frac 13$. But $P(B \mid A) = 1$. Don't swap the two!

**Example 5.** From above: $P(A \mid B) = \frac{0.2}{0.4} = 0.5$.

**Example 6.** A family has two children. At least one of them's a girl. What's the probability that both are? Cases GG, GB, BG: $\frac 13$. And if you know that the **older** one's a girl: GG, GB: $\frac 12$. The information sounds nearly the same, but it isn't.

## The product rule

$$
P(A \cap B) = P(A) \cdot P(B \mid A)
$$

**Example 7.** Two cards without putting one back: both aces: $\frac{4}{52} \cdot \frac{3}{51} = \frac{1}{221}$.

**Example 8.** With three: $P(A \cap B \cap C) = P(A) \cdot P(B \mid A) \cdot P(C \mid A \cap B)$: three hearts: $\frac{13}{52} \cdot \frac{12}{51} \cdot \frac{11}{50} = 0.0129$.

## Independent

$A$ and $B$ are **independent** if $B$ doesn't change anything about $A$:

$$
P(A \mid B) = P(A) \Leftrightarrow P(A \cap B) = P(A) \cdot P(B)
$$

**Example 9.** In Example 3: $0.5 \cdot 0.4 = 0.2$. Independent. You can't see it in the text. You have to calculate it.

**Example 10.** A card: $A$ = "ace", $B$ = "hearts". $\frac{4}{52} \cdot \frac{13}{52} = \frac{1}{52} = P(\text{ace of hearts})$. Independent.

**Incompatible isn't independent!** It's nearly the opposite. If $A$ and $B$ are incompatible and $A$ happens, then $B$ has become impossible. That's as dependent as it gets.

**Example 11.** $P(A) = 0.3$, $P(B) = 0.6$, independent. $P(A \cup B) = 0.3 + 0.6 - 0.18 = 0.72$. And neither: $0.7 \cdot 0.4 = 0.28$. If $A$ and $B$ are independent, then so are their opposites.

**Example 12.** In 1999, an English mother was sentenced because two of her babies had died in their cribs. An expert had multiplied: $\frac{1}{8543}$ for one, so $\frac{1}{73 \text{ million}}$ for two. But in one family, genes and bedrooms are the same, so the two aren't independent at all. And he also confused $P(\text{deaths} \mid \text{innocent})$ with $P(\text{innocent} \mid \text{deaths})$. After more than three years in prison, she was released. So a small mistake in a formula can destroy a life.

## Your turn

**What does $A \cap \bar B$ mean?** $A$ happens and $B$ doesn't.

**What's $\overline{A \cup B}$?** $\bar A \cap \bar B$: neither of the two.

**How do you calculate $P(A \mid B)$?** $\frac{P(A \cap B)}{P(B)}$.

**When are two events independent?** When $P(A \cap B) = P(A) \cdot P(B)$.

**Can incompatible events be independent?** No, unless one of them has probability zero.

## What to take away

Everything follows from three axioms. Given B means: B is the new world, so divide by P(B). Check independence with the product, and never mix it up with incompatible.
