---
title: "Linear Inequalities with One Unknown"
level: 3
subject: maths
unit: "E"
order: 1
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Solve an inequality like an equation, with one dangerous moment: multiply by a negative number, and the sign turns around. Then draw the answer."
---
A van may carry 1,200 kg. The driver weighs 80 kg, and each crate weighs 45 kg. How many crates can be loaded? You could work out when it's exactly 1,200. But nobody wants it to be exactly 1,200. You want to know everything that's allowed, and that's a whole piece of the number line.

## Almost like an equation

$$
80 + 45x \le 1200
$$

Subtract 80, divide by 45: $x \le 24.9$. So up to 24 crates. Here, you have to round **down**, even though it's 24.9.

You may add or subtract anything on both sides, and multiply or divide by any **positive** number. The sign stays as it is.

**Example 1.** $7x - 4 > 3x + 12$: $4x > 16$, $x > 4$. The solution's the interval $(4, +\infty)$.

## The one dangerous moment

$2 < 5$ is true. Multiply both sides by $-1$: $-2$ and $-5$. Now the left one is the bigger one: $-2 > -5$. So:

**If you multiply or divide by a negative number, the inequality sign turns around.**

![A number line with the points 2 and 5 on the right and their mirror images minus 2 and minus 5 on the left. The order has turned around.](/figures/mirrorline.svg)

Multiplying by $-1$ mirrors the whole number line at zero. Whoever was on the right is on the left now.

**Example 2.** $5 - 2x < 11$: $-2x < 6$. Divide by $-2$, and turn the sign: $x > -3$. Check with $x = 0$: $5 < 11$. Right, and 0 is greater than $-3$. Check with $x = -5$: $15 < 11$. Wrong, and $-5$ isn't in the solution. Good.

**Example 3.** You can avoid it. Bring the $x$ to the side where it's positive: $5 - 11 < 2x$, so $-6 < 2x$ and $-3 < x$. That's the same, and no sign had to turn.

## Fractions and parentheses

**Example 4.** 

$$
\frac{x - 1}{2} - \frac{2x + 3}{5} \ge 1
$$

Multiply by 10: $5(x - 1) - 2(2x + 3) \ge 10$, so $5x - 5 - 4x - 6 \ge 10$ and $x \ge 21$.
Check the border: $\frac{20}{2} - \frac{45}{5} = 1$.

**Example 5.** $3(x + 2) < 3x + 10$: $3x + 6 < 3x + 10$, so $6 < 10$. That's always true, so **every** number's a solution. And $2x > 2x + 1$? That gives $0 > 1$: no solution at all.

## Double inequalities

**Example 6.** $-3 \le 2x + 1 < 9$. Do the same thing to all three parts: $-4 \le 2x < 8$, $-2 \le x < 4$. The interval's $[-2, 4)$.

**Example 7.** Temperatures. $50 \le F \le 86$, where $F = 1.8C + 32$. What's that in Celsius? $18 \le 1.8C \le 54$: $10 \le C \le 30$.

**Example 8.** With an absolute value: $|2x - 3| \le 7$ means $-7 \le 2x - 3 \le 7$, so $-2 \le x \le 5$. And $|2x - 3| > 7$ means outside of that: $x < -2$ or $x > 5$. That's two pieces, so you can't write it in one line.

## Ask for the border first

| Story | Inequality | Answer |
| --- | --- | --- |
| at most 24 crates | $x \le 24.9$, whole | 0 to 24 |
| at least 60 points | $x \ge 60$ | $[60, 100]$ |
| A cheaper than B | $20 + 0.1x < 35$ | fewer than 150 |

**Example 9.** You have 6.1, 7.4 and 5.8 on three tests. What do you need on the fourth for a mean of at least 7? $\frac{6.1 + 7.4 + 5.8 + x}{4} \ge 7$: $19.3 + x \ge 28$, $x \ge 8.7$. That's possible, but start today.

**Example 10.** An inequality with a letter in front of the $x$ needs two cases: $ax > 3$. If $a$ is positive, $x > \frac 3a$. If $a$ is negative, $x < \frac 3a$. And for $a = 0$, it says $0 > 3$, so there's no solution. If you don't know the sign, you don't know which way to turn.

**Example 11.** A profit. A T-shirt costs you 6 to make, and the machine was 540. You sell each shirt for 15. From how many on do you earn something? $15x > 540 + 6x$, so $9x > 540$ and $x > 60$. With exactly 60, you've got nothing and owe nothing. That's the **break-even point**, and it's the border that every business wants to know first.

**Example 12.** Two inequalities at the same time. $3x - 1 > 5$ **and** $x + 4 \le 10$: the first says $x > 2$, the second $x \le 6$. Both have to be true, so take what they have in common: $(2, 6]$. If it says **or**, take both pieces together. Here, that would be the whole line, because every number's either greater than 2 or not greater than 6.

How do you check an inequality? You can't put in every solution, because there are infinitely many. But you can do two quick tests. First, put in the border: both sides have to be equal there. That shows that you've calculated correctly. Then put in one easy number, 0 if possible, and see if the story with the sign is right. If 0 makes the original inequality true, it has to be in your solution. If not, it mustn't be. These two tests together catch almost everything.

## Your turn

**What's the solution of $-x < 4$?** $x > -4$. The sign turns around.

**Do you turn the sign when you subtract 5?** No, only when you multiply or divide by a negative number.

**Write the solution of $3x \ge 12$ as an interval.** $[4, +\infty)$.

**What does $0 < 7$ at the end of a calculation mean?** It's always true, so every real number is a solution.

**Solve $|x| < 3$.** $-3 < x < 3$.

## What to take away

Work as with an equation, but turn the sign when you multiply or divide by a negative number. Then test one number from the solution and one from outside.
