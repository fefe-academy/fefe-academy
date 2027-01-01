---
title: "Permutations with Repeated Objects"
level: 3
subject: maths
unit: "K"
order: 3
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "How many ways can you arrange the letters of BANANA? Fewer than you think, because swapping two A's changes nothing. Here's how to count without counting double."
---
Your name's ANNA, and you want a secret name made of the same letters. With four letters, there should be $4! = 24$ possibilities. You begin to write: ANNA, ANAN, AANN, NAAN, NANA, NNAA… and then, nothing. Only six! Where are the other eighteen? They're all there, in fact. They only look exactly like the ones you already have.

## Divide by what you can't see

Paint the letters: $A_1$, $A_2$, $N_1$, $N_2$. Now there are 24 rows. But if the paint comes off, swapping the two A's makes no difference, and swapping the two N's doesn't, either. So each word's been counted $2! \cdot 2! = 4$ times. $\frac{24}{4} = 6$.

In general, with $n$ objects, where one kind appears $a$ times, another $b$ times, another $c$ times:

$$
P = \frac{n!}{a! \cdot b! \cdot c! \cdots}
$$

![On the left, four painted versions of the word ANNA with numbers on the letters. An arrow goes to the right, where all four have become the same word.](/figures/paintoff.svg)

**Example 1.** BANANA: 6 letters, three A's, two N's: $\frac{720}{6 \cdot 2} = 60$.

**Example 2.** MISSISSIPPI: 11 letters, 4 I's, 4 S's, 2 P's: $\frac{39916800}{24 \cdot 24 \cdot 2} = 34650$. Almost 40 million turned into 34,650.

**Example 3.** How many numbers can you make from the digits of 2,233,344? $\frac{7!}{2! \cdot 3! \cdot 2!} = 210$.

## Not only letters

**Example 4.** Seven flags in a row: 3 red, 2 white and 2 blue. $\frac{7!}{3! \cdot 2! \cdot 2!} = 210$ signals. That's the same number as in Example 3. Mathematics can't see whether they're digits or flags.

**Example 5.** In a city with a grid of streets, you want to go 4 blocks east and 3 north. Each way's a word with four E's and three N's: $\frac{7!}{4! \cdot 3!} = 35$ ways.

![A street grid of 4 by 3 blocks. One of the 35 shortest ways from the bottom left to the top right corner is highlighted, and below it is written as a word of E's and N's.](/figures/gridwalk.svg)

**Example 6.** And if you have to pass the bakery, 2 east and 1 north from home? To the bakery: $\frac{3!}{2! \cdot 1!} = 3$. From there: 2 east and 2 north, $\frac{4!}{2! \cdot 2!} = 6$. Together $3 \cdot 6 = 18$. So about half of all the ways lead past the bakery.

If there are only **two** kinds, it's the same as a combination: $\frac{7!}{4! \cdot 3!} = \binom 73$. Out of 7 steps, choose the 3 that go north. So two formulas that you learned separately are the same one.

## With conditions

**Example 7.** BANANA, but it has to begin with B. Fix the B, and arrange AANAN: $\frac{5!}{3! \cdot 2!} = 10$.

**Example 8.** How many arrangements of BANANA have the two N's next to each other? Glue them together into one block: NN, B, A, A, A. Five objects with three A's: $\frac{5!}{3!} = 20$. So in $60 - 20 = 40$ of them, the N's are apart.

**Example 9.** In how many are no two A's next to each other? Put the other three down first, B, N, N: 3 ways. They make four gaps: _B_N_N_. Choose 3 of the 4 gaps for the A's: 4 ways. $3 \cdot 4 = 12$. BANANA itself is one of them. Glue together what must be together, and use gaps for what must be apart.

## Round tables

**Example 10.** Five friends sit down around a round table. In how many ways? In a row, it'd be $5! = 120$. But if everybody moves one seat on, nobody's neighbors change. So each seating's been counted 5 times: $\frac{5!}{5} = 4! = 24$. It's the same idea again: divide by what you can't tell apart.

**Example 11.** And a bracelet with 5 different beads? You can turn it over as well: another half of it goes away. 12.

**Example 12.** You deal 12 cards to 3 players, 4 cards each. In how many ways? Give each card a name tag, four A's, four B's, four C's: $\frac{12!}{4! \cdot 4! \cdot 4!} = 34650$. Sharing things out is the same as writing a word.

If you aren't sure about a formula like this, try it with a tiny example. AAB: $\frac{3!}{2!} = 3$: AAB, ABA, BAA. Right. Three seconds, and you know that you haven't mixed anything up.

And Anna? Her six secret names are AANN, ANAN, ANNA, NAAN, NANA and NNAA. If she wants more, she should take a middle name. With ANNA and EVA together, AAAENNV, there are $\frac{7!}{3! \cdot 2!} = 420$ of them, enough for every day of the year, and for a few birthdays on top.

## Your turn

**How many words are there from the letters of MAMA?** $\frac{4!}{2! \cdot 2!} = 6$.

**Why do you divide by $3!$ if a letter appears three times?** Because swapping these three letters among themselves doesn't change the word.

**How many shortest ways lead 3 blocks east and 2 north?** $\frac{5!}{3! \cdot 2!} = 10$.

**Two letters must stay together. How do you count?** Glue them into one block and arrange the blocks.

**In how many ways can 6 people sit around a round table?** $5! = 120$, because turning the table changes nothing.

## What to take away

First count as if everything were different, then divide by the swaps nobody can see. Words, flags, street corners and card hands are all the same problem.
