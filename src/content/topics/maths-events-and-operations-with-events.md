---
title: "Events and Operations with Events"
level: 2
subject: maths
unit: "M"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "And, or, not: put the outcomes of an experiment into sets and work with them. With a Venn diagram, messy questions suddenly become easy."
---
"Bring me a marker that's red or thick." Your friend comes back with a marker that's red **and** thick. Is that all right? In everyday life, people would argue about it. In math, it's settled: "or" always includes both. To work with chance, you first have to say exactly what you mean. And for that, you only need three little words: and, or, not.

## The sample space

When you can't say in advance what'll happen, it's a **random experiment**. The set of all possible outcomes is the **sample space**, $E$.

- A die: $E = \{1, 2, 3, 4, 5, 6\}$.
- Two coins: $E = \{HH, HT, TH, TT\}$. Note that $HT$ and $TH$ are two different outcomes.
- The last digit of a phone number: $E = \{0, 1, \dots, 9\}$.

An **event** is a part of that, a set of outcomes. "Even number" on a die is $A = \{2, 4, 6\}$. It happens if one of those outcomes comes up.

Two special ones: the **certain** event, $E$ itself ("less than 7"), and the **impossible** event, $\emptyset$ ("an 8").

## Three operations

Let's take a die with $A$ = "even" $= \{2, 4, 6\}$ and $B$ = "greater than 3" $= \{4, 5, 6\}$.

| Operation | Words | Here |
| --- | --- | --- |
| union $A \cup B$ | $A$ **or** $B$, or both | $\{2, 4, 5, 6\}$ |
| intersection $A \cap B$ | $A$ **and** $B$ at once | $\{4, 6\}$ |
| complement $\overline{A}$ | **not** $A$ | $\{1, 3, 5\}$ |

![A Venn diagram of a die. Circle A, even, holds 2, 4 and 6. Circle B, greater than 3, holds 4, 5 and 6. The overlap holds 4 and 6. Outside are 1 and 3.](/figures/dievenn.svg)

There's also the **difference**, $A - B$: in $A$, but not in $B$. Here that's $\{2\}$.

**Example 1.** A number from 1 to 12 is drawn. $A$ = "divisible by 3" $= \{3, 6, 9, 12\}$, $B$ = "less than 7" $= \{1, \dots, 6\}$. $A \cap B = \{3, 6\}$. $A \cup B = \{1, 2, 3, 4, 5, 6, 9, 12\}$. $\overline{A \cup B} = \{7, 8, 10, 11\}$. How many are in the union? Not $4 + 6 = 10$. You've counted 3 and 6 twice, so it's $4 + 6 - 2 = 8$.

## Can they happen together?

Two events are **mutually exclusive** if they can't both happen: $A \cap B = \emptyset$. "Even" and "a 5" on one die, for example. An event and its complement are always exclusive, and together they make up everything.

Be careful, exclusive doesn't mean opposite. "A 1" and "a 6" exclude each other, but one isn't the complement of the other, since it might also be a 3.

## The two rules of De Morgan

What's the opposite of "it's raining **and** it's cold"? Many people say "it isn't raining and it isn't cold". Wrong! If it's raining and warm, the sentence isn't true either. The opposite is: it **isn't raining or it isn't cold**.

$$
\overline{A \cap B} = \overline{A} \cup \overline{B} \qquad \overline{A \cup B} = \overline{A} \cap \overline{B}
$$

When you pull the "not" inside, "and" turns into "or", and the other way round.

**Example 2.** "None of the two dice shows a 6" is the opposite of "at least one shows a 6". Remember this pair. "At least one" and "none" are opposites, and in a lot of problems, that's the key to everything.

## Venn diagrams with numbers

**Example 3.** In a class of 30, 18 play an instrument, 14 do a sport, and 7 do both. Begin in the **middle** with the 7. Only an instrument: $18 - 7 = 11$. Only a sport: $14 - 7 = 7$. At least one: $11 + 7 + 7 = 25$. None: 5.

You can write the same as a table, which is often safer:

| | sport | no sport | |
| --- | --- | --- | --- |
| instrument | 7 | 11 | 18 |
| no instrument | 7 | 5 | 12 |
| | 14 | 16 | 30 |

Now you can read everything from it. Exactly one of them: $11 + 7 = 18$. Instrument, but no sport: 11.

**Example 4.** Two coins are thrown. $A$ = "the first is heads" $= \{HH, HT\}$. $B$ = "at least one is tails" $= \{HT, TH, TT\}$. $A \cap B = \{HT\}$. $A \cup B = E$. So one of the two always happens.

## From words to sets

Most mistakes don't happen with the sets. They happen on the way from the sentence to the symbols. A few words are worth a second look. "Neither $A$ nor $B$" is $\overline{A} \cap \overline{B}$: both of them are missing. "$A$ but not $B$" is $A \cap \overline{B}$, and the word "but" means "and" here. "Exactly one" isn't the same as "at least one", because it leaves out the middle. And "at most two" includes zero, one and two. So before you start to count, say the sentence in your own words, and test it with one outcome that should fit and one that shouldn't.

## Your turn

**What's the sample space?** The set of all the possible outcomes of an experiment.

**A = {1, 2, 3}, B = {3, 4}. What are the union and the intersection?** The union is {1, 2, 3, 4}, and the intersection is {3}.

**What does A or B mean in math?** At least one of the two happens, and both are allowed.

**What's the opposite of "at least one goal"?** No goals at all.

**20 people, 12 like tea, 11 like coffee, 5 like both. How many like neither?** 2, because 12 + 11 − 5 = 18 like at least one.

## What to take away

An event is a set of outcomes. Or is the union, and is the intersection, not is the complement. The opposite of "and" is "or" with both negated, and the opposite of "at least one" is "none". In a Venn diagram, start in the middle.
