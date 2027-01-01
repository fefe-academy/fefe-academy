---
title: "The Divisibility Rules for 2, 3, 5, 9, 10 and 11"
level: 1
subject: maths
unit: "B"
order: 2
status: "available"
updated: "2027-01-01"
video: null
duration: null
cover: "Does 9 go into 12,345,678? You can find out in five seconds without dividing. Learn the quick tests, and see why adding up digits works like magic but isn't."
---
Write down any number as long as you like. Now shuffle its digits around and subtract the smaller number from the bigger one. I don't know your number. But I do know that 9 goes into your result. Every time. It looks like a magic trick, and it's only one of the small rules you're about to learn.

## Which rules only look at the end?

For some numbers, the last digits tell you everything.

| Divisible by | Test | Example |
| --- | --- | --- |
| **2** | the last digit is 0, 2, 4, 6 or 8 | 3,574 |
| **5** | the last digit is 0 or 5 | 1,285 |
| **10** | the last digit is 0 | 960 |
| **4** | the last **two** digits make a multiple of 4 | 7,316, because $16 = 4 \times 4$ |
| **100** | the last two digits are 00 | 4,500 |

Why is the end enough? Take $3{,}574 = 3{,}570 + 4$. The first part is a number of tens, and 2 goes into every ten. So only the 4 has to be checked. For 4 you need two digits, because 4 doesn't go into 10, but it does go into 100.

## Which rules add up the digits?

- A number is divisible by **3** if the sum of its digits is divisible by 3.
- A number is divisible by **9** if the sum of its digits is divisible by 9.

**Example 1.** 5,472: $5 + 4 + 7 + 2 = 18$. 18 is a multiple of 9, so 5,472 is as well. It's $9 \times 608$.

**Example 2.** 2,346: $2 + 3 + 4 + 6 = 15$. 3 goes into 15, but 9 doesn't. So the number is divisible by 3 and not by 9.

**Example 3.** 12,345,678: the sum is 36. So 9 goes into it.

If the sum is still a big number, add its digits again.

## Why on earth does that work?

Because 9 is just one below 10. Think of 400 apples that you pack into bags of 9. From every 100 apples you can pack 99, and **1** is left. So from 4 hundreds, 4 apples are left. From 7 tens, 7 are left. And the ones are left anyway.

![The number 471 taken apart: 4 hundreds are 4 times 99 and 4 left over, 7 tens are 7 times 9 and 7 left over, and 1. The leftovers 4, 7 and 1 make 12.](/figures/ninerule.svg)

$$
471 = 4 \times 99 + 7 \times 9 + (4 + 7 + 1)
$$

The first two parts are full bags. What's left is exactly the **sum of the digits**, 12. Here 9 goes into it once with 3 left over, so 471 isn't divisible by 9. But it's divisible by 3, because 3 goes into the bags and into 12.

And the trick at the beginning? Two numbers with the same digits leave the same remainder when you divide by 9. If you subtract them, the remainders cancel.

## What about 11?

Here you take turns. Start at the right, and **add and subtract** the digits in turn. If you get 0 or a multiple of 11, then 11 goes into the number.

**Example 4.** 3,718: $8 - 1 + 7 - 3 = 11$. Yes, $3{,}718 = 11 \times 338$.

**Example 5.** 2,574: $4 - 7 + 5 - 2 = 0$. Yes, $11 \times 234$.

It works because 10 is one *less* than 11 and 100 is one *more* than 99, so the leftovers take turns between minus and plus.

## And 6?

A number is divisible by 6 if it's divisible by **2 and by 3**. So it must be even, and the sum of its digits must be a multiple of 3. 2,346 passes both tests, and $2{,}346 = 6 \times 391$.

Be careful with this kind of shortcut. Divisible by 2 and by 4 doesn't mean divisible by 8: look at 12. It only works if the two numbers share no divisor except 1.

It's the same with 15. Test for 3 and for 5: 4,035 ends in 5, and its digits make 12, so 15 goes into it 269 times.

For 7 there are rules, but they're more work than dividing. Just divide, or split the number up: $742 = 700 + 42$.

## What is it good for?

**Checking a bill.** Nine people split \$1,278 evenly. Does it come out in whole dollars? $1 + 2 + 7 + 8 = 18$. Yes, \$142 each.

**Making teams.** There are 138 children at a sports day. Can they make teams of 6? 138 is even, and $1 + 3 + 8 = 12$. Yes, 23 teams.

**Simplifying fractions.** In $\frac{111}{234}$ both digit sums, 3 and 9, are divisible by 3. So you can divide the top and the bottom by 3, and get $\frac{37}{78}$.

**Finding typing errors.** Accountants know that if two totals differ by a multiple of 9, somebody has probably swapped two digits, like 54 instead of 45.

## Your turn

**How do you see whether 2 goes into a number?** The last digit is 0, 2, 4, 6 or 8.

**Is 8,001 divisible by 9?** Yes. The digits add up to 9.

**A number ends in 3. Can it be divisible by 3 for that reason?** No. For 3 you need the sum of all the digits. 13 ends in 3, and it isn't divisible.

**How do you test for 6?** The number has to be even, and the sum of its digits must be divisible by 3.

**Why do you look at two digits for 4?** 4 goes into 100 but not into 10, so the tens digit still matters.

## What to take away

For 2, 5 and 10 look at the last digit, and for 4 at the last two. For 3 and 9 add up the digits. For 11 add and subtract them in turn. The digit sum works because every 10, 100 or 1,000 is one more than a number of nines.
