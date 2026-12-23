---
title: "Patterns and the Rule That Makes Them"
level: 1
subject: maths
unit: "D"
order: 1
status: "available"
updated: "2026-12-23"
video: null
duration: null
cover: "Behind a pattern in numbers there is usually a rule. This lesson is about finding that rule, running it forward and backward, and testing it."
---

What is a pattern, and what does finding its rule let you do? A pattern
is what you see in a list, and a rule is what produces it. Picture a row
with one dot, then a row with two, then a row with three, and you can
see what comes next without being told. When you can put the rule into
words or symbols, you can work out any row, however far along it is.

This lesson shows how to find a rule, how to run it forward and
backward, and why a short list of numbers can never prove it.

## How do you find the rule behind a sequence?

A **sequence** is a list of numbers in a definite order, and each number
in it is called a **term**. To find the rule, look at what changes from
one term to the next.

The most common case is an **arithmetic sequence**, where the same
amount is added every time, and the amount added is called the **common
difference**. The sequence 3, 7, 11, 15 has a common difference of 4,
and its rule is "start at 3 and add 4 each time".

The second common kind is a **geometric sequence**, where each term is
the one before it multiplied by the same number, called the **common
ratio**. The sequence 2, 6, 18, 54 has a common ratio of 3.

### How do you calculate the nth term?

You want a formula that gives the $n$th term directly, without listing
all the terms before it. To reach the $n$th term of an arithmetic
sequence, you start at the first term and add the difference $n - 1$
times. For 3, 7, 11, 15 that is $3 + 4(n - 1)$, which simplifies to

$$
a_n = 4n - 1
$$

Check it: for $n = 1$ this gives 3, for $n = 2$ it gives 7, and for $n = 4$ it gives 15. Every one matches.

A geometric sequence works in the same way, with multiplication. You
start at the first term and multiply by the ratio $n - 1$ times. For 2,
6, 18, 54 that gives

$$
a_n = 2 \times 3^{n-1}
$$

## Which sequences turn up again and again?

Two sequences deserve a special mention.

In the **Fibonacci sequence**, each term is the sum of the two before
it, starting from 0 and 1. It runs 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, and
so on. Its numbers turn up when you count the spirals in the head of a
sunflower. In a 2016 study of several hundred sunflower heads, about
four fifths of the counts matched a Fibonacci pattern and the rest did
not. The usual explanation is that each new seed grows at nearly the
same angle from the one before it, in the place with the most room, and
that angle arranges the seeds in spirals.

$$
a_n = a_{n-1} + a_{n-2}
$$

The other is the **counting numbers** themselves, 1, 2, 3, 4, and so on,
whose rule is simply "add 1". A great deal of mathematics rests on this
one sequence.

### How does the Fibonacci rule work?

Take two neighbors in the sequence, 21 and 34. The next term is their
sum, 55, and the one after that is $34 + 55 = 89$. The rule also runs
backward: $34 - 21 = 13$ is the term before 21. It cannot tell you how
many petals a particular flower has. Many daisies have 34, but the
number varies from one flower to the next, and you have to count.

## Where do patterns come from?

Patterns are common because so many processes repeat. A shell grows by
adding a slightly larger piece each time, and money in a savings account
is multiplied by the same number every year. When the same step is
repeated, a sequence comes out of it.

There is a human reason as well. Patterns help people remember, predict
and communicate. A weaver who says "six rows of twenty" has packed a
whole piece of work into four words, and someone who spots that a
sequence is arithmetic has already done most of the work of solving it.

## How can you use a rule backward?

A rule that tells you what comes next can usually tell you what came
before as well, because each step can be undone.

### How do you extend a sequence backward?

A sequence runs 5, 9, 13, 17, and you need to know what came before the 5.
The common difference is 4, so the term before 5 is 5 minus 4, which is
1, and the one before that is 1 minus 4, which is minus 3. The longer
sequence is $-3$, 1, 5, 9, 13, 17.

You can do the same with things you measure. A candle burns down 2
centimeters every hour, and 11 centimeters are left after 3 hours. Add
the 2 centimeters back three times, and you know that it was 17
centimeters tall when it was lit.

## Why does the rule matter more than the list?

Any short list of numbers fits infinitely many rules, so the list alone
does not tell you which rule made it. The list 2, 4, 6 could come from
"add 2 each time", which gives 8 next. It could also come from "add the
two terms before", which gives 10.

When two rules fit the same short list, they disagree sooner or later,
and the place where they disagree tells you which one is right. In this
case the fourth term decides. A rule that you have found is something to
test, and every new term is a test.

Stopping too early is the most common mistake. Mark some points on a
circle, join every pair with a straight line, and count the pieces that
the circle is cut into. With 1, 2, 3, 4 and 5 points you can get 1, 2,
4, 8 and 16 pieces, and the rule looks like doubling. With 6 points the
most you can get is 31.

## Your turn

**What is the common difference of the sequence 12, 19, 26, 33?** It is
7, because each term is 7 more than the one before it.

**A sequence starts at 3 and each term is 4 times the one before. What
is the fifth term?** The terms are 3, 12, 48, 192 and 768, so the fifth
term is 768, which is $3 \times 4^4$.

**Why do Fibonacci numbers turn up in sunflower heads?** Because each
new seed grows at nearly the same angle from the one before it, and that
angle arranges the seeds in spirals whose numbers are usually Fibonacci
numbers.

**What comes before 100 in the sequence of squares, 1, 4, 9, 16, ...?**
The number before it is 81, because 100 is $10^2$ and the square before
that is $9^2$.

**Why is a short list of numbers not enough to pin down its rule?** Because many different rules can be made to fit the same few terms, and they only reveal their differences further along.

## What to take away

A pattern is what you see in a list, and a rule is what produces it.
Arithmetic sequences add the same amount each time, and geometric
sequences multiply by the same number each time. In the Fibonacci
sequence each term is the sum of the two before it. A rule can be run
backward as well as forward. A short list always fits more than one
rule, and the place where two rules disagree is where you find out which
one is right.
