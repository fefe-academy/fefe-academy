---
title: "Experiments, Outcomes and Events"
level: 1
subject: maths
unit: "S"
order: 2
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Will it be heads or tails? Before you can work out a chance, you need to know everything that could happen. Learn to list it all, without forgetting anything and without counting anything twice."
---
Drop a stone, and it falls. You don't need any luck for that. Toss a coin, and nobody in the world can tell you how it'll land. That's what we call a **random experiment**: you know everything that could happen, but not what will happen this time. People thought for thousands of years that nobody could say anything sensible about chance. It was up to the gods. It began with two Frenchmen writing letters to each other in 1654 about a gambling problem. And the very first step was to write down a complete list.

## What's a sample space?

Each thing that can come out is an **outcome**. All of them together are the **sample space**, $S$.

| Experiment | Sample space |
| --- | --- |
| tossing a coin | $S = \{H, T\}$ |
| rolling a die | $S = \{1, 2, 3, 4, 5, 6\}$ |
| drawing a ball from a bag with red, blue and green ones | $S = \{\text{red}, \text{blue}, \text{green}\}$ |
| a penalty kick | $S = \{\text{goal}, \text{no goal}\}$ |

The braces mean: this is a set, a collection in which nothing appears twice.

**Example 1.** Toss two coins. How many outcomes are there? "Two heads, two tails, or mixed", many say, so three. Take a dime and a quarter, and you'll see that there are **four**: HH, HT, TH, TT. The dime can be heads and the quarter tails, or the other way around. That's not the same thing. This little mistake has cost many gamblers a lot of money.

## How do you make sure that nothing's missing?

**With a tree.** At each step, draw a branch for each possibility.

![A tree diagram for three tosses of a coin. Each branch splits into heads and tails, so that there are 2, then 4, then 8 ends, from HHH to TTT.](/figures/cointree.svg)

**Example 2.** Three tosses: $2 \times 2 \times 2 = 8$ outcomes. HHH, HHT, HTH, HTT, THH, THT, TTH, TTT. Notice the order. It's like the alphabet, so you can't forget one.

**With a table**, if there are two steps.

**Example 3.** Two dice, a red one and a white one. Put the numbers of the red one in the rows and those of the white one in the columns. That's $6 \times 6 = 36$ outcomes. (2, 5) and (5, 2) are two different cells.

If you only need to know **how many**, multiply the numbers of possibilities for each step.

**Example 4.** A menu has 3 starters, 4 main dishes and 2 desserts: $3 \times 4 \times 2 = 24$ different meals.

## What's an event?

An **event** is something that you can wait for, such as "an even number". It consists of all the outcomes for which it's true.

**Example 5.** With one die:

- $A$ = "even" $= \{2, 4, 6\}$
- $B$ = "more than 4" $= \{5, 6\}$
- $C$ = "a seven" $= \{\,\}$, which is **impossible**
- $D$ = "less than 10" $= \{1, 2, 3, 4, 5, 6\}$, which is **certain**

If you roll a 6, then $A$, $B$ and $D$ have all happened at once.

## How do you combine events?

![Two overlapping circles inside a rectangle with the numbers 1 to 6. The circle A contains 2, 4 and 6, the circle B contains 5 and 6. The 6 lies in both, and 1 and 3 lie outside.](/figures/vennevents.svg)

| You say | It means | For $A$ and $B$ above |
| --- | --- | --- |
| $A$ **and** $B$, $A \cap B$ | both at once | $\{6\}$ |
| $A$ **or** $B$, $A \cup B$ | at least one of them | $\{2, 4, 5, 6\}$ |
| **not** $A$, $\overline{A}$ | the opposite, the *complement* | $\{1, 3, 5\}$ |

In mathematics, "or" includes the case that both are true. If a sign says "free for children or students", nobody will send away a child who's also a student.

**Example 6.** Two events that can't happen at the same time are called **mutually exclusive**. "Even" and "a five" are. "Even" and "a multiple of 3" aren't, because of the 6.

**Example 7.** *What's the opposite?* The opposite of "all three coins show heads" isn't "all three show tails". It's "at least one tail", and that's 7 of the 8 outcomes. The opposite of "at least one six" is "no six". Whenever you read "at least one", think of the opposite. It's usually much shorter.

**Example 8.** In the table for two dice, look for "the sum is 7": (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Six outcomes. "The sum is 12" has only one, and "the sum is 1" has none. So not all sums are equally easy to get. If you ever have to bet on a sum, take the 7.

**Example 9.** *Without putting back.* There are four cards on the table, A, B, C and D. You draw two of them, one after the other. First step: 4 possibilities, second step: only 3, because one card is gone. $4 \times 3 = 12$. If the order doesn't matter, so that AB and BA count as the same hand, it's half: 6.

## Your turn

**What's a random experiment?** One whose possible outcomes you know in advance, while nobody can say which of them will come this time.

**How many outcomes are there when you toss two coins?** Four: HH, HT, TH and TT. Heads-tails and tails-heads are two different outcomes.

**Which outcomes belong to the event "a multiple of 3" when you roll a die?** The outcomes 3 and 6.

**What's the opposite of "at least one head" in three tosses?** "No head at all", so TTT. It's just one single outcome.

**When are two events mutually exclusive?** When they can't both happen at once, so they have no outcome in common.

## What to take away

List everything that can happen: that's the sample space. A tree or a table makes sure that nothing's missing, and for a count, you multiply the possibilities of each step. An event is a part of that list. And means both, or means at least one, and the complement is everything else.
