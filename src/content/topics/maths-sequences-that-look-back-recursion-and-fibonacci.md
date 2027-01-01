---
title: "Sequences That Look Back: Recursion and Fibonacci"
level: 2
subject: maths
unit: "D"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Some rules don't tell you the value, only how to get from one term to the next. Meet recursion, and the most famous sequence of all."
---
Somebody asks you where the library is. You could say "42 Oak Street". Or you could say "go to where you are now, and then take the next left". The first is an address. The second is a step. A lot of things in nature only know the second kind. A tree has no idea what it'll look like in ten years. It only knows what to do next with what it's got today.

## The step rule

A **recursive** rule tells you how to get a term from the one before it. It always has two parts: a **start** and a **step**.

**Example 1.**

$$
a_1 = 5, \qquad a_n = a_{n-1} + 3
$$

"Start with 5, and each term is the one before plus 3." So 5, 8, 11, 14…

If you leave out the start, the rule's useless. "Plus 3" could begin anywhere.

**Example 2.** $b_1 = 2, \; b_n = 3b_{n-1} - 1$. So $b_2 = 5$, $b_3 = 14$, $b_4 = 41$.

| | Explicit (an address) | Recursive (a step) |
| --- | --- | --- |
| Example | $a_n = 3n + 2$ | $a_1 = 5, \; a_n = a_{n-1} + 3$ |
| The 100th term | directly: 302 | after 99 steps |
| Easy to find? | often not | often yes |
| Used by | people who are in a hurry | computers and spreadsheets |

In a spreadsheet, you write 5 in the first cell, `=A1+3` in the second, and drag it down. That's recursion, and your computer doesn't mind doing 99 steps.

## Rabbits

In 1202, an Italian called Leonardo of Pisa, known today as **Fibonacci**, set a puzzle. A pair of newborn rabbits is put in a field. After two months, and then every month, each pair has a new pair. Nobody dies. How many pairs are there after a year?

In each month, all the pairs of the month **before** are still there. And those that were already there **two months ago** are now old enough to have a new pair. So:

$$
F_1 = 1, \quad F_2 = 1, \qquad F_n = F_{n-1} + F_{n-2}
$$

$$
1, \; 1, \; 2, \; 3, \; 5, \; 8, \; 13, \; 21, \; 34, \; 55, \; 89, \; 144, \; \dots
$$

Here the step looks back at **two** terms, so you need two starting values. After twelve months, there are 144 pairs.

![A family tree of rabbit pairs over six months. Young pairs are small, grown pairs are large and have a new young pair each month. The number of pairs at the right of each row is 1, 1, 2, 3, 5, 8.](/figures/fibtree.svg)

Rabbits don't really behave like that, and Fibonacci knew it. But the numbers have turned up everywhere since then. Count the spirals on a pine cone or a pineapple, and you'll very often find 8 and 13. Indian scholars had found them centuries earlier, too, when they were counting the rhythms that you can make out of short and long syllables.

**Example 3.** You're climbing a staircase, and you take either one or two steps at a time. In how many ways can you climb 5 steps? The last move came either from step 4 or from step 3. So the number of ways for 5 is the number for 4 plus the number for 3. One step: 1 way. Two steps: 2 ways. Then 3, 5, **8**. There it is again.

## The golden ratio

Divide each Fibonacci number by the one before it:

$$
\frac{2}{1} = 2, \quad \frac{3}{2} = 1.5, \quad \frac{5}{3} \approx 1.667, \quad \frac{8}{5} = 1.6, \quad \frac{13}{8} = 1.625, \quad \frac{144}{89} \approx 1.61798
$$

It swings back and forth, and settles down at about 1.618034. That's the **golden ratio**, $\varphi = \frac{1 + \sqrt{5}}{2}$. Why exactly that number? If the ratio settles at $\varphi$, then a term is $\varphi$ times the one before, and $\varphi^2$ times the one before that. So the rule $F_n = F_{n-1} + F_{n-2}$ turns into $\varphi^2 = \varphi + 1$, and the positive number that does that is $\varphi$.

## Turning a step into an address

**Example 4.** $a_1 = 4, \; a_n = a_{n-1} + 6$. To get to place $n$, you take $n - 1$ steps of 6: $a_n = 4 + 6(n-1) = 6n - 2$.

**Example 5.** Money in the bank. You have \$1,000, every year it grows by 2%, and then you add \$100. So $a_0 = 1000$ and $a_n = 1.02 \cdot a_{n-1} + 100$. After one year \$1,120, after two \$1,242.40. Here the step is easy to understand, and the address is ugly. So stay with the step, and let a spreadsheet do the walking.

## Your turn

**What two things does a recursive rule need?** A start, and a step that tells you how to get each term from the one before.

**A sequence has a₁ = 3, a_n = 2a_{n−1}. What's a₄?** 24. The terms are 3, 6, 12, 24.

**What comes after 89 in the Fibonacci sequence?** 144, because 55 + 89 = 144.

**Write 10, 7, 4, 1… as a recursive rule.** a₁ = 10, and each term is the one before minus 3.

**Which is better for finding the 1,000th term, recursive or explicit?** Explicit. The recursive rule needs 999 steps to get there.

## What to take away

A recursive rule gives a start and a step from each term to the next. An explicit rule gives each term directly. In the Fibonacci sequence, every term is the sum of the two before it, and the quotients of neighbors approach the golden ratio.
