---
title: "The Counting Principle and Trees"
level: 3
subject: maths
unit: "K"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "How many license plates, menus, and passwords are there? One multiplication answers all of them, if you ask the right question at each step."
---
A bicycle lock has four rings with ten digits each. You've forgotten the number. Should you try them all? At two seconds each, that takes five and a half hours. And a password with eight letters? At a thousand tries per second, your computer would need more than six years. It's the same little calculation both times, and it explains why every website wants just one more character from you.

## Step by step: multiply

If you make a choice in several steps, with $n_1$ possibilities for the first step, $n_2$ for the second, and so on, then there are

$$
n_1 \cdot n_2 \cdot n_3 \cdots
$$

possibilities altogether.

![A tree with 3 starters, and from each of them 2 main courses, and from each of those 2 desserts. At the ends, there are 12 menus.](/figures/menutree.svg)

**Example 1.** 3 starters, 2 main courses, 2 desserts: $3 \cdot 2 \cdot 2 = 12$ menus. In the tree, you can see each of them as a path from the root to a leaf.

**Example 2.** A license plate with 4 digits and 3 letters out of 20: $10^4 \cdot 20^3 = 80$ million. That's enough for a large country.

So imagine it as a row of empty boxes, and write in each box how many choices you have there.

## With or without repeating

**Example 3.** A three-digit code: $10 \cdot 10 \cdot 10 = 1000$. With three **different** digits: $10 \cdot 9 \cdot 8 = 720$. After the first one's used up, only nine are left.

**Example 4.** How many three-digit **numbers** are there? The first digit can't be 0: $9 \cdot 10 \cdot 10 = 900$. With different digits: $9 \cdot 9 \cdot 8 = 648$. In the second box, the zero's allowed again. So nine, once more.

**Fill the most difficult box first.**

**Example 5.** Even three-digit numbers with different digits. The last digit has to be even, the first one not zero, and both want something. Split it up:
- Ends in 0: $9 \cdot 8 = 72$.
- Ends in 2, 4, 6 or 8: 4 for the last, 8 for the first (not 0, not the last one), 8 for the middle: 256.

Together: 328.

## Either or: add

If something happens **one way or another**, and never both at once, you add.

**Example 6.** You've got 5 novels, 3 comics and 4 mysteries. One book for the trip: $5 + 3 + 4 = 12$ possibilities. One of each kind: $5 \cdot 3 \cdot 4 = 60$.

| Word | Do |
| --- | --- |
| first … then, both, and | multiply |
| either … or | add |
| at least one | all minus none |

## All minus none

**Example 7.** Four-digit codes with **at least one** 7. Counting them directly is a mess: one 7, two of them, three… But it's easy to count those **without** a 7: $9^4 = 6561$. So $10000 - 6561 = 3439$.

**Example 8.** Passwords with 6 to 8 characters, small letters and digits: $36^6 + 36^7 + 36^8 \approx 2.9 \cdot 10^{12}$. The longest ones make up 97% of them. One more character helps more than all the special signs together.

## When a tree's better

If the number of choices **depends** on what happened before, the multiplication fails. Then draw the tree.

![A tree for a match in which the first to win two games wins. Some branches end after two games and some after three. There are six ends.](/figures/bestofthree.svg)

**Example 9.** Two friends play until somebody's won two games. How many courses can the match take? AA, ABA, ABB, BAA, BAB, BB: 6. Some branches are shorter than others, and no formula would've told you that.

**Example 10.** In how many ways can you climb 5 stairs, if you take one or two at a time? Let $a_n$ be the number for $n$ stairs. The last step was a single one or a double one: $a_n = a_{n - 1} + a_{n - 2}$. 1, 2, 3, 5, 8. So 8 ways. Those are the Fibonacci numbers! A tree that repeats itself often hides a rule like this.

**Example 11.** A map has four countries around a fifth one in the middle, in a ring. How many ways are there to color it with 4 colors so that neighbors are different? Middle: 4. Three colors are left for the ring of four. If the first and the third country have the same color: $3 \cdot 1 \cdot 2 \cdot 2 = 12$. If they're different: $3 \cdot 2 \cdot 1 \cdot 1 = 6$. Together 18, times 4: 72. Here, splitting into cases saved you.

**Example 12.** Why do websites want a longer password? With small letters only, each new letter means **times 26**. From 8 to 9 letters, the 6.6 years turn into 172. From 9 to 10, into almost 4,500 years. But that's only true if you pick the letters by chance. "password1" has nine characters, and a computer tries it in the very first second.

## Your turn

**You have 4 shirts and 5 pairs of pants. How many outfits is that?** $4 \cdot 5 = 20$.

**When do you add instead of multiplying?** When you take one thing or another, and not both.

**How many four-digit numbers are there?** $9 \cdot 10^3 = 9000$.

**How do you count "at least one"?** Take all of them and subtract those with none.

**Which box do you fill first?** The one with the strictest condition.

## What to take away

One step after another: multiply. Either this or that: add. At least one: all minus none. And if the steps depend on each other, draw the tree.
