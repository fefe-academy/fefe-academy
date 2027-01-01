---
title: "Frequency Tables"
level: 1
subject: maths
unit: "R"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Thirty answers in a heap tell you nothing. Put them in a table with the right columns, and they start to talk. Learn to count, to compare groups of different sizes, and to sort numbers into classes."
---
You've asked all your friends how many siblings they have. Here's what you got: 1, 2, 0, 1, 1, 3, 0, 2, 1, 1, 0, 1, 4, 2, 1, 0, 1, 2, 1, 1, 3, 0, 2, 1, 0. Now somebody asks: "And? What came out of it?" You look at the paper, and you don't know what to say. All the information's there, and still you can't see anything. It's like a room in which everything's lying on the floor. It has to be put away first.

## How do you make order?

Count how many times each value appears. That's its **absolute frequency**, $f$. Go through the list **once**, and make a mark for each answer. Don't go through it again for each value, or you'll overlook something.

| Siblings $x$ | Frequency $f$ | Relative frequency | Percent | Cumulative $F$ |
| --- | --- | --- | --- | --- |
| 0 | 6 | 0.24 | 24% | 6 |
| 1 | 11 | 0.44 | 44% | 17 |
| 2 | 5 | 0.20 | 20% | 22 |
| 3 | 2 | 0.08 | 8% | 24 |
| 4 | 1 | 0.04 | 4% | 25 |
| **Total** | **25** | **1** | **100%** | |

Check it at the end. All frequencies together have to give the number of people you've asked, $N = 25$.

## What are the other columns for?

The **relative frequency** is the share of the whole: $h = \frac{f}{N}$. All of them together make 1. Times 100, it's a percentage.

**Example 1.** 11 out of 25 have one sibling: $11 \div 25 = 0.44 = 44\%$.

Why do you need that? To **compare groups of different sizes**.

**Example 2.** In your group, 6 of 25 are only children. In another one, it's 7 of 35. Where are there more? In numbers, the other one. But $6 \div 25 = 24\%$ and $7 \div 35 = 20\%$. So as a share, it's yours.

The **cumulative frequency** $F$ adds up everything so far. It answers questions with "at most".

**Example 3.** How many have at most 2 siblings? Look at the last column: 22. And how many have at least 2? $25 - 17 = 8$. You take away those with 0 or 1.

## What kinds of data are there?

- **Qualitative** data are words: favorite color, hair color, native language. You can count them, but you can't calculate with them. Nobody's ever found the average of red and blue.
- **Quantitative** data are numbers. If you can only count them, like siblings or goals, they're **discrete**. If you measure them, like height, time or mass, they're **continuous**. Then every value in between is possible.

Careful: a number isn't always a quantity. The number on a player's shirt is a name. The average of all the shirt numbers doesn't tell you anything.

The whole group you want to know something about is the **population**. If you can't ask them all, you choose a part, a **sample**.

## What if nearly every value is different?

Measure the height of 20 people, and you'll get 20 different numbers. A table with 20 rows and a 1 in each of them doesn't help. So put neighbors together in **classes**.

**Example 4.** Heights in centimeters: 148, 151, 153, 155, 156, 157, 158, 159, 160, 161, 162, 162, 164, 165, 166, 168, 170, 171, 174, 179.

| Height (cm) | Frequency | Percent |
| --- | --- | --- |
| 145 to under 155 | 3 | 15% |
| 155 to under 165 | 10 | 50% |
| 165 to under 175 | 6 | 30% |
| 175 to under 185 | 1 | 5% |

Now you can see it: half of them are between 155 and 165 cm.

Three rules for classes: they all have the **same width**, there are no gaps, and every value belongs to exactly one of them. That's why it says "to **under** 165". Someone with exactly 165 cm goes into the next class. Take about as many classes as the square root of the number of values. For 20 values that's 4 or 5, and for 100 it's about 10.

What do you lose? The exact values. From the table, nobody can tell if somebody is 157 or 158 cm tall. You always pay with details for an overview.

**Example 5.** *Finding a missing number.* In a table with $N = 40$, one value has a relative frequency of 0.35, and another one has a frequency of 12. What's left for the third value? $0.35 \times 40 = 14$. $40 - 14 - 12 = 14$.

**Example 6.** *Backward from percentages.* A poll says: 37.5% for the beach, 50% for the mountains, 12.5% for staying at home. How many people were asked, at the least? $12.5\% = \frac{1}{8}$, so the number has to be divisible by 8. It could have been as few as 8 people! So always ask how many there were. A percentage doesn't tell you.

## Your turn

**What's the difference between absolute and relative frequency?** The absolute one is a count, and the relative one is the share of the total, a number between 0 and 1.

**What do all the relative frequencies add up to?** Always 1, or 100%. If not, something was miscounted or rounded.

**9 of 60 people are left-handed. What's the relative frequency?** It's 0.15, or 15%.

**Which column do you need for the question "how many have at most 3"?** The cumulative frequency. It adds up everything from the first row to that one.

**When do you put data into classes?** When there are many different values, as with heights or times, so that a row for each one would show you nothing.

## What to take away

Count each value once through the list, and check that the counts add up to the total. Relative frequencies let you compare groups of different sizes, and cumulative ones answer questions with at most. With many different values, make classes of equal width without gaps, and always say how many people were asked.
