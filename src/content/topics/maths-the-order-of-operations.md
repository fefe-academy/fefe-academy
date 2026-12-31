---
title: "The Order of Operations"
level: 1
subject: maths
unit: "B"
order: 5
status: "available"
updated: "2026-12-31"
video: null
duration: null
cover: "One agreement about what to calculate first keeps everybody's answers the same. Learn it, then use it on long expressions with powers, fractions and nested parentheses."
---
Type $2 + 3 \times 4$ into two different calculators, and a very cheap one may tell you 20 while the other says 14. The cheap one works from left to right. The correct answer is 14, because mathematicians everywhere agree that multiplication goes before addition.

Without that agreement, a formula would mean different things to different people. With it, you can write long expressions with few parentheses, and everyone reads them in the same way.

## What is the order?

1. **Parentheses**, starting with the innermost ones.
2. **Powers and roots.**
3. **Multiplications and divisions**, from left to right.
4. **Additions and subtractions**, from left to right.

Apply it to this expression:

$$
5 + 2 \times (9 - 6)^2
$$

The parentheses give 3. The power gives $3^2 = 9$. Then $2 \times 9 = 18$, and finally $5 + 18 = 23$.

### Does multiplication go before division?

They share the same step, and you take them in the order they appear. In $24 \div 4 \times 3$, the division comes first simply because it stands on the left. You get $6 \times 3 = 18$. Somebody who multiplies first gets $24 \div 12 = 2$, which is wrong.

Subtraction and addition work the same way. $10 - 4 + 3$ is $6 + 3 = 9$, never $10 - 7$.

## Why this order and not another?

Think about what a multiplication means. Three packs of 6 bottles and 2 loose ones are $2 + 3 \times 6$ bottles. You have to work out the packs before adding the loose bottles, and that gives 20. Adding first would create five packs that don't exist.

A power is a repeated multiplication in the same way, so it is unpacked before the multiplications around it. That is why $2 \times 5^2$ is 50, while $(2 \times 5)^2$ is 100. Parentheses are the way to say that you want something else.

## Which signs act like invisible parentheses?

A fraction bar groups everything above it and everything below it. A root groups all that it covers.

$$
\frac{18 + 6}{5 - 2} = \frac{24}{3} = 8 \qquad \sqrt{25 + 144} = \sqrt{169} = 13
$$

When you type the fraction into a calculator you have to write those parentheses yourself: (18 + 6) ÷ (5 − 2). Leaving them out is a classic mistake. The calculator would read 18 + 6 ÷ 5 − 2, which is 17.2.

## How do you work through a long expression?

Do one step per line, copy everything you haven't touched yet, and line up the equals signs. It looks slow, and it is the fastest way to be right.

$$
\begin{aligned} 40 - 3 \times \left[2 + (7 - 4)^2\right] + 12 \div 4 &= 40 - 3 \times \left[2 + 3^2\right] + 12 \div 4 \\ &= 40 - 3 \times \left[2 + 9\right] + 12 \div 4 \\ &= 40 - 3 \times 11 + 12 \div 4 \\ &= 40 - 33 + 3 \\ &= 10 \end{aligned}
$$

Square brackets do the same job as parentheses. They only help you see which one closes which.

### How do negative numbers fit in?

The minus sign in front of a power waits its turn. In $-4^2$ the power goes first and the result is $-16$. If you mean the square of $-4$, write $(-4)^2 = 16$.

$$
(-2)^3 - 5 \times (-3) + 4^2 \div (-8) = -8 + 15 - 2 = 5
$$

### And fractions?

The order is the same. You only need patience.

$$
\frac{1}{2} + \frac{3}{4} \times \left(\frac{5}{3} - 1\right) = \frac{1}{2} + \frac{3}{4} \times \frac{2}{3} = \frac{1}{2} + \frac{1}{2} = 1
$$

## How do you turn a sentence into an expression?

Read slowly and decide what is grouped. "Add 4 to 6 and multiply the result by 5" needs parentheses: $(4 + 6) \times 5 = 50$. "Add 4 to the product of 6 and 5" doesn't: $4 + 6 \times 5 = 34$.

Here is a shopping example. You buy 3 notebooks at 2.50 dollars and 2 pens at 1.20 dollars, and you pay with a 20 dollar bill. The change is

$$
20 - (3 \times 2.50 + 2 \times 1.20) = 20 - (7.50 + 2.40) = 10.10
$$

The parentheses matter, because you subtract the whole bill. Without them, the price of the pens would be added to your change.

## Your turn

**What is the value of $36 \div 6 \times 2$?** It is 12. Division and multiplication have the same rank, so you go from left to right: $36 \div 6 = 6$, and then $6 \times 2 = 12$.

**Where do you put parentheses in $4 + 8 \div 2$ to make the result 6?** Around the sum: $(4 + 8) \div 2 = 12 \div 2 = 6$. Without parentheses the division goes first and the result is 8.

**Why does a calculator give the wrong answer if you type a fraction without parentheses?** The bar of a fraction groups the whole numerator and the whole denominator. When you type it on one line that grouping disappears, and the calculator divides only the two numbers next to the division sign.

**What is $3 \times 2^4$, and why is it not $6^4$?** It is $3 \times 16 = 48$. The exponent belongs only to the 2, because powers are calculated before multiplications.

**How do you deal with parentheses inside other parentheses?** Start with the innermost pair and replace it with its value. Then the next pair becomes the innermost one, and you continue outward until none are left.

## What to take away

Work out parentheses first, then powers and roots, then multiplications and divisions from left to right, and then additions and subtractions from left to right. Fraction bars and roots group what they cover, as parentheses do. Write one step per line, and copy carefully what you haven't used yet.
