---
title: "Harder Problems with Systems: Digits, Ages and Alloys"
level: 2
subject: maths
unit: "G"
order: 7
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "Problems that hide their equations well. Digits that swap places, people who were once as old as somebody else, and metals melted together."
---
"When I was as old as you are now, you were half as old as I am now." People have been tormenting each other with sentences like that for at least a hundred years. Read it once, and your head spins. Read it twice, and it's worse. But draw a little table, fill in two letters, and it falls apart into two harmless lines. Hard problems are usually just easy ones with a good disguise.

## Digits

Remember that the **place** of a digit gives it its value. A number with the digits $t$ and $u$ is $10t + u$. With the digits swapped, it's $10u + t$.

**Example 1.** The digits of a two-digit number add up to 13. If you swap them, the number gets 45 smaller. Find it.

$$
\begin{cases} t + u = 13 \\ 10u + t = 10t + u - 45 \end{cases}
$$

The second one tidies up to $9t - 9u = 45$, so $t - u = 5$. Add: $2t = 18$, so $t = 9$ and $u = 4$. It's 94, and $94 - 49 = 45$.

Did you see that? When you swap the digits, the number always changes by $9(t - u)$. So the difference can always be divided by 9. If somebody at the cash register is off by \$27 or \$63, an accountant looks for two swapped digits first.

**Example 2.** A two-digit number is 4 times its digit sum, and if you add 18 to it, the digits swap. $10t + u = 4(t + u)$ gives $6t = 3u$, so $u = 2t$. The second one gives $9u - 9t = 18$, so $u - t = 2$. Together: $t = 2$, $u = 4$. It's 24.

## Ages that jump through time

Now that sentence from the beginning. Let $x$ be the speaker's age now, and $y$ the other one's. When was the speaker as old as you are now? That was $x - y$ years ago.

![A table with two rows, me and you, and two columns, now and then. Now: x and y. Then, x minus y years ago: y and 2y minus x. An arrow shows that both go back by the same number of years.](/figures/meyoutable.svg)

| | Now | Then, $x - y$ years ago |
| --- | --- | --- |
| Me | $x$ | $y$ |
| You | $y$ | $y - (x - y) = 2y - x$ |

"You were half as old as I am now": $2y - x = \frac{x}{2}$. So $2y = \frac{3x}{2}$, and $y = \frac{3}{4}x$.

**Example 3.** And together, we're 63. So $x + \frac{3}{4}x = 63$, $x = 36$ and $y = 27$. Check: nine years ago I was 27, as old as you are now, and you were 18, half of 36.

The key's always the same. The **difference** between two ages never changes.

## Alloys and mixtures

One equation for the total mass, one for the pure part.

**Example 4.** A jeweler has gold with a fineness of 0.950 and gold with 0.700. She needs 50 g of 0.800. How much of each does she take?

$$
\begin{cases} x + y = 50 \\ 0.95x + 0.70y = 0.80 \cdot 50 = 40 \end{cases}
$$

With $y = 50 - x$: $0.95x + 35 - 0.7x = 40$, so $0.25x = 5$. She takes 20 g of the better one and 30 g of the other.

**Example 5.** Two bars of silver. If you melt together 3 kg of the first and 1 kg of the second, you get 82% silver. With 1 kg of the first and 3 kg of the second, it's 74%. How pure are they? Here the **percentages** are the unknowns:

$$
\begin{cases} 3p + q = 4 \cdot 82 = 328 \\ p + 3q = 4 \cdot 74 = 296 \end{cases}
$$

Add both: $4p + 4q = 624$, so $p + q = 156$. Subtract that from the first: $2p = 172$, $p = 86$ and $q = 70$.

Adding the two equations gave something nice, because they were symmetric. Keep your eyes open for that. It often saves a lot of work.

## Work and pipes

**Example 6.** Two pipes fill a pool together in 6 hours. If the first runs alone for 5 hours and then the second alone for 8 hours, it's just full as well. How long would each of them need alone? The unknown should be the **part per hour**: $a$ and $b$.

$$
\begin{cases} 6a + 6b = 1 \\ 5a + 8b = 1 \end{cases}
$$

From the first, $a = \frac{1}{6} - b$. Then $\frac{5}{6} - 5b + 8b = 1$, so $3b = \frac{1}{6}$, $b = \frac{1}{18}$, and $a = \frac{1}{9}$. So they need 9 and 18 hours.

If you'd chosen the **times** as unknowns, there'd have been fractions with $x$ in the basement. The right choice of letters is half of the solution.

## A plan for hard ones

1. Read it slowly, and write a table.
2. Choose letters that make the sentences short, and not necessarily the thing they ask for.
3. Look for what **never changes**: an age difference, the mass of pure metal, a distance, one whole job.
4. Write one equation for each fact.
5. Before you solve, look at the system. Can you add, subtract or divide to make it simpler?
6. Check in the text, word for word.

## Your turn

**How do you write a three-digit number with the digits a, b, c?** 100a + 10b + c.

**By how much does 73 change if you swap its digits?** By 36. That's 9 times the difference of the digits, 9 · 4.

**What never changes between two people's ages?** Their difference. The quotient changes all the time.

**A pipe fills a pool in 12 hours. What's its part per hour?** One twelfth. Parts per hour can be added, times can't.

**Which two equations do you write for an alloy?** One for the total mass, and one for the mass of the pure metal.

## What to take away

Write digits with their place value, keep age differences constant, balance total and pure mass, and measure work in parts per hour. A table and well-chosen letters turn a hard problem into two short equations.
